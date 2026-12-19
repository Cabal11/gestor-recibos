// components/auth/signup-form.tsx
"use client";
import { useState } from "react";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { PasswordInput } from "@/components/ui/password-input";
import {
  authButton,
  authCard,
  authCardHighlight,
  authInput,
  authLink,
  authTitle,
} from "@/lib/styles/auth-styles";
import { FormErrors, getFieldErrors, signupSchema } from "@/types/auth.schema";
import { SignUp } from "@/lib/auth/auth";
import { ServerStatusBanner } from "./server-status-banner";
import { useServerStatus } from "@/hooks/use-server-status";

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<typeof Card>) {
  //Variables para el estado del servidor
  const { status } = useServerStatus();
  const waking = status === "waking";

  //Validacion de formulario
  const router = useRouter();
  const [errors, setErrors] = useState<FormErrors>({});
  const [pending, setPending] = useState(false);

  const clearError = (field: string) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <Card className={cn(authCard, "w-full max-w-md", className)} {...props}>
      <div className={authCardHighlight} />

      <CardHeader className="gap-2">
        <CardTitle className={authTitle}>Crear una cuenta</CardTitle>
        <CardDescription className="leading-relaxed">
          Introduce tus datos a continuación para crear tu cuenta
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ServerStatusBanner />
        <form
          noValidate
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);

            //Validar que los datos sean correctos
            const result = signupSchema.safeParse({
              name: String(formData.get("name") ?? ""),
              email: String(formData.get("email") ?? "").trim(),
              password: String(formData.get("password") ?? ""),
            });

            //Si hay errores mostrarlos segun el campo
            if (!result.success) {
              setErrors(getFieldErrors(result.error));
              return;
            }

            setErrors({});
            setPending(true);

            //Envio de los datos con toast promise
            const { name, email, password } = result.data;
            const promise = SignUp(name, email, password);

            toast.promise(promise, {
              loading: "Creando cuenta...",
              success: "Cuenta creada correctamente",
              error: (err) => err.message || "Error al registrarse",
            });

            //Redirigir a login
            try {
              await promise;
              router.push("/login");
            } catch {
            } finally {
              setPending(false);
            }
          }}
        >
          <FieldGroup className="gap-5">
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor="name">Nombre completo</FieldLabel>
              <Input
                id="name"
                type="text"
                name="name"
                placeholder="John Doe"
                aria-invalid={!!errors.name}
                onChange={() => clearError("name")}
                className={authInput}
              />
              {errors.name && <FieldError>{errors.name}</FieldError>}
            </Field>

            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor="email">Correo electrónico</FieldLabel>
              <Input
                id="email"
                type="email"
                name="email"
                placeholder="m@example.com"
                aria-invalid={!!errors.email}
                onChange={() => clearError("email")}
                className={authInput}
              />
              {errors.email && <FieldError>{errors.email}</FieldError>}
              <FieldDescription>
                Usaremos esto para contactarte. No compartiremos tu correo
                electrónico con nadie más.
              </FieldDescription>
            </Field>

            <Field data-invalid={!!errors.password}>
              <FieldLabel htmlFor="password">Contraseña</FieldLabel>
              <PasswordInput
                id="password"
                name="password"
                minLength={8}
                aria-invalid={!!errors.password}
                onChange={() => clearError("password")}
                className={authInput}
              />
              {errors.password ? (
                <FieldError>{errors.password}</FieldError>
              ) : (
                <FieldDescription>
                  Debe tener al menos 8 caracteres.
                </FieldDescription>
              )}
            </Field>

            <FieldGroup className="gap-4 pt-1">
              <Field>
                <Button
                  type="submit"
                  disabled={pending || waking}
                  className={authButton}
                >
                  {waking
                    ? "Esperando el servidor"
                    : pending
                      ? "Creando cuenta..."
                      : "Crear cuenta"}
                </Button>
                <FieldDescription className="px-6 text-center">
                  ¿Ya tienes una cuenta?{" "}
                  <a href="/login" className={authLink}>
                    Iniciar sesión
                  </a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
