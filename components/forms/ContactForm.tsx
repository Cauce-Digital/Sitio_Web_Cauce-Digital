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

function formatearTelefono(digits: string): string {
  const d = digits.slice(0, 12);
  // Formato chileno: 9 1234 5678 (1 + 4 + 4)
  // Para otros países aplica agrupación genérica de 3+3+3
  if (d.length <= 1) return d;
  if (d.length <= 5) return `${d.slice(0, 1)} ${d.slice(1)}`;
  return `${d.slice(0, 1)} ${d.slice(1, 5)} ${d.slice(5)}`;
}

export function ContactForm({ origen }: Props) {
  const [estado, setEstado] = useState<Estado>("vacio");
  const [campos, setCampos] = useState<CamposFormulario>(CAMPOS_INICIALES);
  const [errores, setErrores] = useState<Partial<Record<keyof CamposFormulario, string>>>({});
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [consentimiento, setConsentimiento] = useState(false);
  const [errorConsentimiento, setErrorConsentimiento] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  // Estado local, no forma parte de CamposFormulario ni del schema — se
  // concatena con telefono recién al construir el payload (3e).
  const [codigoPais, setCodigoPais] = useState("+56");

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
      telefono: `${codigoPais} ${parsed.data.telefono}`,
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
          placeholder="María González"
          value={campos.nombre}
          onChange={(e) => {
            actualizarCampo("nombre", e.target.value);
            if (errores.nombre && e.target.value.trim()) {
              setErrores((prev) => ({ ...prev, nombre: undefined }));
            }
          }}
          aria-invalid={Boolean(errores.nombre)}
          disabled={enviando}
          className="bg-white"
        />
        {errores.nombre && <p className="text-sm text-destructive">{errores.nombre}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="telefono">Teléfono</Label>
        <div className="flex gap-2">
          <select
            value={codigoPais}
            onChange={(e) => setCodigoPais(e.target.value)}
            disabled={enviando}
            className="h-8 rounded-lg border border-input bg-white
                       px-2.5 py-1 text-sm outline-none transition-colors
                       focus-visible:border-ring focus-visible:ring-3
                       focus-visible:ring-ring/50
                       disabled:pointer-events-none disabled:opacity-50"
          >
            <option value="+56">🇨🇱 +56</option>
            <option value="+54">🇦🇷 +54</option>
            <option value="+51">🇵🇪 +51</option>
            <option value="+57">🇨🇴 +57</option>
            <option value="+55">🇧🇷 +55</option>
            <option value="+34">🇪🇸 +34</option>
            <option value="+1">🇺🇸 +1</option>
          </select>
          <Input
            id="telefono"
            name="telefono"
            type="tel"
            inputMode="numeric"
            placeholder="9 1234 5678"
            value={formatearTelefono(campos.telefono)}
            onChange={(e) => {
              const soloDigitos = e.target.value.replace(/\D/g, "").slice(0, 12);
              actualizarCampo("telefono", soloDigitos);
              if (errores.telefono) {
                setErrores((prev) => ({ ...prev, telefono: undefined }));
              }
            }}
            aria-invalid={Boolean(errores.telefono)}
            disabled={enviando}
            className="flex-1 bg-white"
          />
        </div>
        {errores.telefono && (
          <p className="text-sm text-destructive">{errores.telefono}</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="correo">Correo</Label>
        <Input
          id="correo"
          name="correo"
          type="email"
          placeholder="maria@empresa.com"
          value={campos.correo}
          onChange={(e) => {
            actualizarCampo("correo", e.target.value);
            if (errores.correo) {
              // Limpiar el error solo cuando el valor empiece a ser válido
              const esValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value);
              if (esValido) {
                setErrores((prev) => ({ ...prev, correo: undefined }));
              }
            }
          }}
          onBlur={(e) => {
            const valor = e.target.value.trim();
            if (!valor) return; // campo vacío — el error lo maneja el submit
            const esValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
            if (!esValido) {
              setErrores((prev) => ({ ...prev, correo: "Ingresa un correo válido." }));
            }
          }}
          aria-invalid={Boolean(errores.correo)}
          disabled={enviando}
          className="bg-white"
        />
        {errores.correo && <p className="text-sm text-destructive">{errores.correo}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="empresa">Empresa</Label>
        <Input
          id="empresa"
          name="empresa"
          placeholder="Mi Empresa Ltda."
          value={campos.empresa}
          onChange={(e) => {
            actualizarCampo("empresa", e.target.value);
            if (errores.empresa && e.target.value.trim()) {
              setErrores((prev) => ({ ...prev, empresa: undefined }));
            }
          }}
          aria-invalid={Boolean(errores.empresa)}
          disabled={enviando}
          className="bg-white"
        />
        {errores.empresa && <p className="text-sm text-destructive">{errores.empresa}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="mensaje">Mensaje</Label>
        <Textarea
          id="mensaje"
          name="mensaje"
          placeholder="Cuéntanos qué te gustaría mejorar..."
          value={campos.mensaje}
          onChange={(e) => actualizarCampo("mensaje", e.target.value)}
          aria-invalid={Boolean(errores.mensaje)}
          disabled={enviando}
          className="min-h-12 bg-white"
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
