import { Resend } from "resend";
import { contactoSchema, type ContactoPayload } from "@/lib/validations/contacto";
import { checkRateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/config";

const resend = new Resend(process.env.RESEND_API_KEY);

// TODO (antes del deploy real): reemplazar por un remitente de un dominio
// verificado en Resend (ej. contacto@caucedigital.cl) — el sandbox de Resend
// solo entrega de forma confiable al correo dueño de la cuenta.
const REMITENTE = "Cauce Digital <onboarding@resend.dev>";

const TIMEOUT_MS = 10_000;

async function conTimeout<T>(promesa: Promise<T>, ms: number): Promise<T> {
  const timeout = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("Tiempo de espera agotado")), ms);
  });
  return Promise.race([promesa, timeout]);
}

async function entregarLeadADestino(contacto: ContactoPayload) {
  await conTimeout(
    resend.emails.send({
      from: REMITENTE,
      to: siteConfig.correo,
      replyTo: contacto.correo,
      subject: `Nuevo contacto desde ${contacto.origen}`,
      text: [
        `Nombre: ${contacto.nombre}`,
        `Teléfono: ${contacto.telefono}`,
        `Correo: ${contacto.correo}`,
        `Empresa: ${contacto.empresa}`,
        `Origen: ${contacto.origen}`,
        "",
        "Mensaje:",
        contacto.mensaje,
      ].join("\n"),
    }),
    TIMEOUT_MS
  );
}

async function enviarCopiaAlVisitante(contacto: ContactoPayload) {
  await conTimeout(
    resend.emails.send({
      from: REMITENTE,
      to: contacto.correo,
      subject: "Recibimos tu mensaje — Cauce Digital",
      text: [
        `Hola ${contacto.nombre},`,
        "",
        "Recibimos tu mensaje y te contactaremos a la brevedad.",
        "",
        "Copia de lo que nos enviaste:",
        contacto.mensaje,
        "",
        "Más información sobre cómo tratamos tus datos: https://caucedigital.cl/privacidad",
      ].join("\n"),
    }),
    TIMEOUT_MS
  );
}

export async function POST(req: Request) {
  const body = await req.json();

  // Honeypot — campo "website" del formulario. Si viene lleno, es un bot;
  // se descarta en silencio, sin delatar el motivo ni consumir cuota de rate limit.
  if (body.website) {
    return Response.json({ ok: true });
  }

  const allowed = await checkRateLimit(req);
  if (!allowed) {
    return Response.json(
      { ok: false, error: "Demasiados intentos. Intenta más tarde." },
      { status: 429 }
    );
  }

  const parsed = contactoSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: "Revisa los datos ingresados." },
      { status: 400 }
    );
  }

  try {
    await entregarLeadADestino(parsed.data);
    await enviarCopiaAlVisitante(parsed.data);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Fallo en /api/contacto", {
      error: error instanceof Error ? error.message : String(error),
      timestamp: new Date().toISOString(),
    });
    return Response.json(
      { ok: false, error: "No pudimos enviar tu mensaje." },
      { status: 500 }
    );
  }
}
