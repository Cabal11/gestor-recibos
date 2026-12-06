import { cookies } from "next/headers";

export async function getSession() {
  const cookieStore = await cookies();
  const cookie = cookieStore.toString();

  console.log("========== SESSION DEBUG ==========");
  console.log("¿Hay cookies?:", !!cookie);
  console.log(
    "Nombres de cookies:",
    cookieStore.getAll().map((c) => c.name),
  );

  if (!cookie) {
    console.log("No hay cookies en Next.js");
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
console.log("STATUS EXPRESS:", response.status);
    // if (!response.ok) return null;

    const session = await response.json();

    console.log("SESSION EXPRESS:", session.authenticated);
    console.log("USER EXPRESS:", !!session.user);

    console.log("===================================");
    if (!session.authenticated || !session.user) {
      return null;
    }

    return session;
  } catch (error) {
    console.error("Error obteniendo session ", error);
    return null;
  }
}
