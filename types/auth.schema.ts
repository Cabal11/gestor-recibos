import { z } from "zod";

// LOGIN: Que los campos no estén vacíos.
export const loginSchema = z.object({
  email: z.email("Ingresa un correo válido"),
  password: z.string().min(1, "Ingresa tu contraseña"),
});

// SIGNUP: Se aplican las reglas.
export const signupSchema = z.object({
  name: z.string().trim().min(2, "Ingresa tu nombre completo"),
  email: z.email("Ingresa un correo válido"),
  password: z
    .string()
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .max(128, "La contraseña es demasiado larga"),
});

export type FormErrors = Record<string, string | undefined>;

// Convierte el error de Zod en { campo: "primer mensaje" }
export function getFieldErrors(error: z.ZodError): FormErrors {
  //Inicializar errores
  const errors: FormErrors = {};

  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? "");
    // Solo guarda el primer mensaje de cada campo
    if (field && !errors[field]) {
      errors[field] = issue.message;
    }
  }

  return errors;
}
