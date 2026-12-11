// components/auth/signup-form.tsx
"use client";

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
import { SignUp } from "@/lib/auth";

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<typeof Card>) {
  const router = useRouter(); // si ya lo declaras en tu componente, deja el tuyo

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
        {/* ---- Tu lógica se queda exactamente igual ---- */}
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const name = formData.get("name") as string;
            const email = formData.get("email") as string;
            const password = formData.get("password") as string;

            //Envio de los datos
            const promise = SignUp(name, email, password);
            toast.promise(promise, {
              loading: "Creando cuenta...",
              success: (data) => {
                console.log("Cuenta creada correctamente ", data);
                return "Cuenta creada";
              },
              error: (err) => err.message || "Error al registrarse",
            });

            //Redirigir a login
            try {
              await promise;
              router.push("/login");
            } catch {}
          }}
        >
          <FieldGroup className="gap-5">
            <Field>
              <FieldLabel htmlFor="name">Nombre completo</FieldLabel>
              <Input
                id="name"
                type="text"
                name="name"
                placeholder="John Doe"
                required
                className={authInput}
              />
            </Field>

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
              <FieldDescription>
                Usaremos esto para contactarte. No compartiremos tu correo
                electrónico con nadie más.
              </FieldDescription>
            </Field>

            <Field>
              <FieldLabel htmlFor="password">Contraseña</FieldLabel>
              <PasswordInput
                id="password"
                name="password"
                minLength={8}
                required
                className={authInput}
              />
              <FieldDescription>
                Debe tener al menos 8 caracteres.
              </FieldDescription>
            </Field>

            <FieldGroup className="gap-4 pt-1">
              <Field>
                <Button type="submit" className={authButton}>
                  Crear cuenta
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
