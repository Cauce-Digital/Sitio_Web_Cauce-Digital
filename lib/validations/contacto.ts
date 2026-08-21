import { z } from "zod";

export const contactoSchema = z.object({
  nombre: z.string().min(2, "Ingresa tu nombre."),
  telefono: z
    .string()
    .regex(/^[0-9+\s-]+$/, "Ingresa un teléfono válido."),
  correo: z.email("Ingresa un correo válido."),
  empresa: z.string().min(2, "Ingresa el nombre de tu empresa."),
  mensaje: z.string().min(10, "Cuéntanos un poco más (mínimo 10 caracteres)."),
  origen: z.string().default("general"),
});

export type ContactoPayload = z.infer<typeof contactoSchema>;
