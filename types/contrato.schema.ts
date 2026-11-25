import { z } from "zod";

const contratoSchema = z.object({
  id: z.coerce.number().positive(),
  tipo: z.coerce.string().min(1, "Ingresa un tipo de contrato o servicio"),
  numero: z.string().min(1, "Ingrese un numero de contrato o servicio"),
});

export const contratoInputSchema = contratoSchema.omit({ id: true });
export const contratoUpdateSchema = contratoSchema;

export type ContratoUpdate = z.infer<typeof contratoSchema>;
export type ContratoInputForm = z.infer<typeof contratoInputSchema>;
