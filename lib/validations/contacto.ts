import { z } from "zod";

export const contactoSchema = z.object({
  nombre: z.string().min(2, "Ingresa tu nombre."),
  telefono: z
    .string()
    .min(6, "Ingresa un teléfono válido.")
    .max(20, "El teléfono es demasiado largo.")
    .regex(/^\+?[0-9\s-]+$/, "Solo se permiten números."),
  correo: z.email("Ingresa un correo válido."),
  empresa: z.string().min(2, "Ingresa el nombre de tu empresa."),
  mensaje: z.string().min(10, "Cuéntanos un poco más (mínimo 10 caracteres)."),
  origen: z.string().default("general"),
});

export type ContactoPayload = z.infer<typeof contactoSchema>;

// Esquema de cliente: agrega el checkbox de consentimiento a la Política de
// Privacidad. Es un requisito de UI/legal, no de negocio — el servidor
// (route.ts) sigue validando con contactoSchema, sin este campo.
export const contactoClienteSchema = contactoSchema.extend({
  consentimiento: z.literal(true, { error: "Debes aceptar para continuar" }),
});

export type ContactoClientePayload = z.infer<typeof contactoClienteSchema>;
