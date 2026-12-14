import { cookies } from "next/headers";
import { API_URL } from "../api";

export async function getSession() {
  const cookieStore = await cookies();
  const cookie = cookieStore.toString();

  if (!cookie) {
    return null;
  }

  try {
    const response = await fetch(`${process.env.BACKEND_URL}/api/session`, {
      method: "GET",
      headers: {
        Cookie: cookie,
      },
      cache: "no-store",
    });

    const session = await response.json();

    if (!session.authenticated || !session.user) {
      return null;
    }

    return session;
  } catch (error) {
    console.error("Error obteniendo session ", error);
    return null;
  }
}
