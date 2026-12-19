"use client";
import { cn } from "cn";
import { SignIn } from "@/lib/auth/auth";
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
  authLinkMuted,
  authTitle,
} from "@/lib/styles/auth-styles";
import { useState } from "react";
import { FormErrors, getFieldErrors, loginSchema } from "@/types/auth.schema";
import { toast } from "sonner";

import { ServerStatusBanner } from "./server-status-banner";
import { useServerStatus } from "@/hooks/use-server-status";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  //Variables para el estado del servidor
  const { status } = useServerStatus();
  const waking = status === "waking";

  const [errors, setErrors] = useState<FormErrors>({});
  const [pending, setPending] = useState(false);

  // Al escribir en un campo, se borra su error
  const clearError = (field: string) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <div
      className={cn("flex w-full max-w-md flex-col gap-6", className)}
      {...props}
    >
      <Card className={authCard}>
        <div className={authCardHighlight} />

        <CardHeader className="gap-2">
          <CardTitle className={authTitle}>
            Inicia sesión en tu cuenta
          </CardTitle>
          <CardDescription className="leading-relaxed">
            Introduce tu correo electrónico a continuación para iniciar sesión
            en tu cuenta
          </CardDescription>
        </CardHeader>

        <CardContent>
          <ServerStatusBanner />
          <form
            noValidate
            onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);

              //Validar datos de login
              const result = loginSchema.safeParse({
                email: String(formData.get("email") ?? "").trim(),
                password: String(formData.get("password") ?? ""),
              });

              //Si falla guarda los errores y los muestra
              if (!result.success) {
                setErrors(getFieldErrors(result.error));
                return;
              }

              //Si todo sale bien no hay errores y deshabilita el boton
              setErrors({});
              setPending(true);

              try {
                await SignIn(result.data.email, result.data.password);
              } catch (error) {
                toast.error(
                  error instanceof Error
                    ? error.message
                    : "No se pudo iniciar sesión",
                );
              } finally {
                setPending(false);
              }
            }}
          >
            <FieldGroup className="gap-5">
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
              </Field>

              <Field data-invalid={!!errors.password}>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Contraseña</FieldLabel>
                  <a href="#" className={cn("ml-auto", authLinkMuted)}>
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>
                <PasswordInput
                  id="password"
                  name="password"
                  aria-invalid={!!errors.email}
                  onChange={() => clearError("password")}
                  className={authInput}
                />
                {errors.password && <FieldError>{errors.password}</FieldError>}
              </Field>

              <Field className="gap-4 pt-1">
                <Button
                  type="submit"
                  disabled={pending || waking}
                  className={authButton}
                >
                  {waking
                    ? "Esperando el servidor"
                    : pending
                      ? "Iniciando sesión..."
                      : "Iniciar sesión"}
                </Button>
                <FieldDescription className="text-center">
                  ¿No tienes cuenta?{" "}
                  <a href="/signup" className={authLink}>
                    Regístrate
                  </a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
