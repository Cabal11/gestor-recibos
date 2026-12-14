import { redirect } from "next/navigation";
import { getSession } from "@/lib/get-session";
import { authClient } from "@/lib/auth_client";
// export const dynamic = "force-dynamic"

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const session = await getSession();
  const { data: session } = authClient.useSession();

  //Validar si esta autenticado o si existe el user
  // if (!session?.authenticated || !session?.user) {
  //   redirect("/login");
  // }
  if (!session?.user) {
    redirect("/login");
  }

  return <>{children}</>;
}

