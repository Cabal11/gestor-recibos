"use client";
import { cn } from "cn";
import { SignIn } from "@/lib/auth";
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

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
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
          {/* ---- Tu lógica se queda exactamente igual ---- */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const email = formData.get("email") as string;
              const password = formData.get("password") as string;
              await SignIn(email, password);
            }}
          >
            <FieldGroup className="gap-5">
              <Field>
                <FieldLabel htmlFor="email">Correo electrónico</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="m@example.com"
                  required
                  className={authInput}
                />
              </Field>

              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Contraseña</FieldLabel>
                  <a href="#" className={cn("ml-auto", authLinkMuted)}>
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>
                <PasswordInput
                  id="password"
                  name="password"
                  required
                  className={authInput}
                />
              </Field>

              <Field className="gap-4 pt-1">
                <Button type="submit" className={authButton}>
                  Iniciar sesión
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
