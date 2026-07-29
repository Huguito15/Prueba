import { z } from "zod";
import { consultationTypes } from "@/lib/business";

const consultTypeSlugs = consultationTypes.map((c) => c.slug) as [
  string,
  ...string[],
];

export const bookingRequestSchema = z.object({
  consultType: z.enum(consultTypeSlugs),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha no válida"),
  time: z.string().regex(/^\d{2}:\d{2}$/, "Hora no válida"),
  firstName: z.string().min(2, "Indica tu nombre"),
  lastName: z.string().min(2, "Indica tus apellidos"),
  email: z.string().email("Indica un correo válido"),
  phone: z.string().min(6, "Indica un teléfono de contacto"),
  notes: z.string().max(2000).optional(),
});

export type BookingRequestValues = z.infer<typeof bookingRequestSchema>;
