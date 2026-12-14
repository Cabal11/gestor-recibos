import { getAuthErrorMessage } from "../error/auth-error";
import { authClient } from "./auth_client";

//Registro de usuario
export async function SignUp(nombre: string, correo: string, pass: string) {
  const { data, error } = await authClient.signUp.email({
    name: nombre,
    email: correo,
    password: pass,
  });

  if (error) {
    console.error(error.message);
    throw new Error(getAuthErrorMessage(error));
  }

  return data;
}

//Inicio de sesion
export async function SignIn(email: string, pass: string) {
  const { data, error } = await authClient.signIn.email({
    email: email,
    password: pass,
    callbackURL: "/dashboard",
  });

  if (error) {
    console.error(error.message);
    throw new Error(getAuthErrorMessage(error));
  }
  return data;
}

//Cierre de sesion
export async function LogOut() {
  const { error } = await authClient.signOut({
    callbackURL: "/login",
  });

  if (error) {
    throw new Error(error.message);
  }
}

export const session = async () => {};
