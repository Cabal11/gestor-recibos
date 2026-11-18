import { z } from "zod";

const pagoSchema = z.object({
  id: z.coerce.number().positive(),
  tipo: z.coerce.string().min(1, "Ingresa un nombre"),
  fecha: z.string(),
  monto: z.coerce.number({ error: "El monto es requerido" }).positive({error: "Debe ser positivo el monto"}),
  estado: z.enum(["pagado", "vencido", "pendiente"], {
    error: "Seleccione un estado",
  }),
});

export const updatePagoSchema = pagoSchema;
export const pagoInputSchema = pagoSchema.omit({ id: true });

export type PaymentInputForm = z.infer<typeof pagoInputSchema>;
export type UpdatePago = z.infer<typeof updatePagoSchema>;
