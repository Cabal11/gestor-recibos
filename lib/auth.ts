import { toast } from "sonner";
import { authClient } from "./auth_client";
import { redirect } from "next/navigation";

export async function SignUp(nombre: string, correo: string, pass: string) {
  const { data, error } = await authClient.signUp.email({
    name: nombre,
    email: correo,
    password: pass,
  });

  if (error) {
    console.error(error.message);
    throw new Error(error.message);
  }
  console.log("usuario registrado: ", data);
  return data;
}

export async function SignIn(email: string, pass: string) {
  console.log("email ", email);
  console.log("pass ", pass);
  const { error } = await authClient.signIn.email({
    email: email,
    password: pass,
    callbackURL: "/dashboard",
  });

  if (error) {
    console.error(error.message);
    return false;
  }
}

export async function LogOut() {
  return authClient.signOut({
    callbackURL: "/login",
  });
}

export const session = async () => {};
