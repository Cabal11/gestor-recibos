import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/get-session";

// export const dynamic = "force-dynamic"

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  

  // Validar si esta autenticado o si existe el user
  if (!session?.authenticated || !session?.user) {
    redirect("/login");
  }
  

  return <>{children}</>;
}

