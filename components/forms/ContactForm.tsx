"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Turnstile } from "@marsidev/react-turnstile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { contactoClienteSchema, type ContactoPayload } from "@/lib/validations/contacto";
import { siteConfig } from "@/lib/config";

type Estado = "vacio" | "llenando" | "validando" | "enviando" | "exito" | "error";

type CamposFormulario = {
  nombre: string;
  telefono: string;
  correo: string;
  empresa: string;
  mensaje: string;
};

const CAMPOS_INICIALES: CamposFormulario = {
  nombre: "",
  telefono: "",
  correo: "",
  empresa: "",
  mensaje: "",
};

type Props = {
  origen: string;
};

export function ContactForm({ origen }: Props) {
  const [estado, setEstado] = useState<Estado>("vacio");
  const [campos, setCampos] = useState<CamposFormulario>(CAMPOS_INICIALES);
  const [errores, setErrores] = useState<Partial<Record<keyof CamposFormulario, string>>>({});
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [consentimiento, setConsentimiento] = useState(false);
  const [errorConsentimiento, setErrorConsentimiento] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  function actualizarCampo(campo: keyof CamposFormulario, valor: string) {
    setCampos((prev) => ({ ...prev, [campo]: valor }));
    if (estado === "vacio") {
      setEstado("llenando");
    }
  }

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setEstado("validando");
    setMensajeError(null);

    const honeypot = (evento.currentTarget.elements.namedItem("website") as HTMLInputElement)
      ?.value;

    const parsed = contactoClienteSchema.safeParse({ ...campos, origen, consentimiento });
    if (!parsed.success) {
      const camposConError: Partial<Record<keyof CamposFormulario, string>> = {};
      let errorConsentimientoActual: string | null = null;
      for (const issue of parsed.error.issues) {
        const campo = issue.path[0];
        if (campo === "consentimiento") {
          errorConsentimientoActual ??= issue.message;
        } else if (campo && !camposConError[campo as keyof CamposFormulario]) {
          camposConError[campo as keyof CamposFormulario] = issue.message;
        }
      }
      setErrores(camposConError);
      setErrorConsentimiento(errorConsentimientoActual);
      setEstado("llenando");
      return;
    }

    setErrores({});
    setErrorConsentimiento(null);

    if (!turnstileToken) {
      setMensajeError("Verificación de seguridad pendiente. Espera un momento.");
      setEstado("error");
      return;
    }

    setEstado("enviando");

    // consentimiento es un requisito de UI/legal — no forma parte del
    // payload que espera el servidor (route.ts valida con contactoSchema).
    const payload: ContactoPayload = {
      nombre: parsed.data.nombre,
      telefono: parsed.data.telefono,
      correo: parsed.data.correo,
      empresa: parsed.data.empresa,
      mensaje: parsed.data.mensaje,
      origen: parsed.data.origen,
    };

    try {
      const respuesta = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, website: honeypot, turnstileToken }),
      });
      const resultado = await respuesta.json();

      if (!resultado.ok) {
        setMensajeError(resultado.error ?? "No pudimos enviar tu mensaje.");
        setEstado("error");
        return;
      }

      setEstado("exito");
      setCampos(CAMPOS_INICIALES);
      setConsentimiento(false);
      setTurnstileToken(null);
    } catch {
      setMensajeError("No pudimos enviar tu mensaje.");
      setEstado("error");
    }
  }

  if (estado === "exito") {
    return (
      <Alert>
        <AlertTitle>¡Listo! Recibimos tu mensaje.</AlertTitle>
        <AlertDescription>
          Te contactaremos a la brevedad. También te enviamos una copia a tu
          correo.
        </AlertDescription>
      </Alert>
    );
  }

  const enviando = estado === "enviando" || estado === "validando";

  return (
    <form onSubmit={manejarEnvio} noValidate className="flex flex-col gap-2">
      <input type="hidden" name="origen" value={origen} />

      {/* Honeypot — oculto visualmente (clip, no display:none) para no
          delatar el mecanismo a bots que sí detectan ese atributo. */}
      <div
        className="absolute h-px w-px overflow-hidden whitespace-nowrap [clip:rect(0,0,0,0)]"
        aria-hidden="true"
      >
        <label htmlFor="website">No completar este campo</label>
        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="nombre">Nombre</Label>
        <Input
          id="nombre"
          name="nombre"
          value={campos.nombre}
          onChange={(e) => actualizarCampo("nombre", e.target.value)}
          aria-invalid={Boolean(errores.nombre)}
          disabled={enviando}
        />
        {errores.nombre && <p className="text-sm text-destructive">{errores.nombre}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="telefono">Teléfono</Label>
        <Input
          id="telefono"
          name="telefono"
          type="tel"
          value={campos.telefono}
          onChange={(e) => actualizarCampo("telefono", e.target.value)}
          aria-invalid={Boolean(errores.telefono)}
          disabled={enviando}
        />
        {errores.telefono && <p className="text-sm text-destructive">{errores.telefono}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="correo">Correo</Label>
        <Input
          id="correo"
          name="correo"
          type="email"
          value={campos.correo}
          onChange={(e) => actualizarCampo("correo", e.target.value)}
          aria-invalid={Boolean(errores.correo)}
          disabled={enviando}
        />
        {errores.correo && <p className="text-sm text-destructive">{errores.correo}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="empresa">Empresa</Label>
        <Input
          id="empresa"
          name="empresa"
          value={campos.empresa}
          onChange={(e) => actualizarCampo("empresa", e.target.value)}
          aria-invalid={Boolean(errores.empresa)}
          disabled={enviando}
        />
        {errores.empresa && <p className="text-sm text-destructive">{errores.empresa}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="mensaje">Mensaje</Label>
        <Textarea
          id="mensaje"
          name="mensaje"
          value={campos.mensaje}
          onChange={(e) => actualizarCampo("mensaje", e.target.value)}
          aria-invalid={Boolean(errores.mensaje)}
          disabled={enviando}
          className="min-h-12"
        />
        {errores.mensaje && <p className="text-sm text-destructive">{errores.mensaje}</p>}
      </div>

      {estado === "error" && (
        <Alert variant="destructive">
          <AlertTitle>{mensajeError}</AlertTitle>
          <AlertDescription>
            Si prefieres, escríbenos directo por{" "}
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              WhatsApp
            </a>
            .
          </AlertDescription>
        </Alert>
      )}

      <div className="flex flex-col gap-1.5">
        <label className="flex items-start gap-2 text-sm text-text-secondary">
          <input
            type="checkbox"
            checked={consentimiento}
            onChange={(e) => {
              setConsentimiento(e.target.checked);
              if (errorConsentimiento) {
                setErrorConsentimiento(null);
              }
            }}
            aria-invalid={Boolean(errorConsentimiento)}
            disabled={enviando}
            className="mt-0.5 size-4 shrink-0 rounded border-border accent-primary"
          />
          <span>
            He leído y acepto la{" "}
            <Link href="/privacidad" className="underline hover:text-text">
              Política de Privacidad
            </Link>
          </span>
        </label>
        {errorConsentimiento && (
          <p className="text-sm text-destructive">{errorConsentimiento}</p>
        )}
      </div>

      <Turnstile
        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
        onSuccess={(token) => setTurnstileToken(token)}
        onExpire={() => setTurnstileToken(null)}
        onError={() => setTurnstileToken(null)}
      />

      <Button type="submit" size="lg" disabled={enviando} className="font-semibold">
        {estado === "enviando" ? "Enviando…" : "Enviar mensaje"}
      </Button>

      <p className="text-sm text-text-secondary">
        Al enviar este formulario aceptas que usemos tus datos solo para
        responder tu mensaje — no se almacenan ni se comparten. Más detalle en
        nuestra{" "}
        <a href="/privacidad" className="underline hover:text-text">
          política de privacidad
        </a>
        .
      </p>
    </form>
  );
}
