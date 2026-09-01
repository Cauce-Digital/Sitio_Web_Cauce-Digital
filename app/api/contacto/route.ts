import { Resend } from "resend";
import { contactoSchema, type ContactoPayload } from "@/lib/validations/contacto";
import { checkRateLimit } from "@/lib/rate-limit";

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

async function verificarTurnstile(token: unknown): Promise<boolean> {
  if (typeof token !== "string" || !token) {
    return false;
  }

  try {
    const respuesta = await conTimeout(
      fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          secret: process.env.TURNSTILE_SECRET_KEY,
          response: token,
        }),
      }),
      TIMEOUT_MS
    );
    const resultado = await respuesta.json();
    return resultado.success === true;
  } catch (error) {
    console.error("Fallo al verificar Turnstile", {
      error: error instanceof Error ? error.message : String(error),
      timestamp: new Date().toISOString(),
    });
    return false;
  }
}

async function entregarLeadADestino(contacto: ContactoPayload) {
  const { error } = await conTimeout(
    resend.emails.send({
      from: REMITENTE,
      to: "cuentasluisvalv@gmail.com", // TODO R9: cambiar a caucedigital.cl@gmail.com tras verificar dominio en Resend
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
  if (error) throw new Error(`Resend entrega lead: ${error.message}`);
}

async function buscarContactoPorEmail(email: string): Promise<string | null> {
  const formula = encodeURIComponent(`{Email}="${email}"`);
  const respuesta = await conTimeout(
    fetch(
      `https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/Contactos?filterByFormula=${formula}`,
      {
        headers: { Authorization: `Bearer ${process.env.AIRTABLE_PAT}` },
      }
    ),
    TIMEOUT_MS
  );

  if (!respuesta.ok) {
    throw new Error(`Airtable buscar contacto: ${respuesta.status}`);
  }

  const resultado = await respuesta.json();
  if (!resultado.records) {
    throw new Error("Airtable: respuesta inesperada en búsqueda");
  }
  if (resultado.records.length === 0) {
    return null;
  }
  if (!resultado.records[0].id) {
    throw new Error("Airtable: respuesta inesperada en búsqueda");
  }
  return resultado.records[0].id;
}

async function crearContacto(data: ContactoPayload): Promise<string> {
  const respuesta = await conTimeout(
    fetch(`https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/Contactos`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.AIRTABLE_PAT}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fields: {
          "Nombre Completo": data.nombre,
          Email: data.correo,
          Teléfono: data.telefono,
          Empresa: data.empresa,
        },
      }),
    }),
    TIMEOUT_MS
  );

  if (!respuesta.ok) {
    throw new Error(`Airtable crear contacto: ${respuesta.status}`);
  }

  const resultado = await respuesta.json();
  if (!resultado.id) {
    throw new Error("Airtable: id ausente al crear contacto");
  }
  return resultado.id;
}

async function crearOportunidad(contactoId: string, data: ContactoPayload): Promise<void> {
  const respuesta = await conTimeout(
    fetch(`https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/Oportunidades`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.AIRTABLE_PAT}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fields: {
          Contactos: [contactoId],
          Status: "Nuevo Prospecto",
          "Último Contacto": new Date().toISOString().split('T')[0],
          Comentarios: data.mensaje,
        },
      }),
    }),
    TIMEOUT_MS
  );

  if (!respuesta.ok) {
    throw new Error(`Airtable crear oportunidad: ${respuesta.status}`);
  }
}

async function sincronizarConAirtable(data: ContactoPayload): Promise<void> {
  try {
    const contactoId = await buscarContactoPorEmail(data.correo);
    const id = contactoId ?? (await crearContacto(data));
    await crearOportunidad(id, data);
  } catch (error) {
    console.error("Airtable sync error:", {
      operation: "sincronizarConAirtable",
      message: error instanceof Error ? error.message : String(error),
    });
  }
}

async function enviarCopiaAlVisitante(contacto: ContactoPayload) {
  const { error } = await conTimeout(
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
  if (error) console.error("Resend copia visitante:", { message: error.message });
}

export async function POST(req: Request) {
  const body = await req.json();

  // Honeypot — campo "website" del formulario. Si viene lleno, es un bot;
  // se descarta en silencio, sin delatar el motivo ni consumir cuota de rate limit.
  if (body.website) {
    return Response.json({ ok: true });
  }

  const turnstileValido = await verificarTurnstile(body.turnstileToken);
  if (!turnstileValido) {
    return Response.json(
      { ok: false, error: "Verificación de seguridad fallida. Recarga la página." },
      { status: 400 }
    );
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
    await sincronizarConAirtable(parsed.data);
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
