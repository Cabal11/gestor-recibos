import { redirect } from "next/navigation";
import { getSession } from "@/lib/get-session";
// export const dynamic = "force-dynamic"

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
console.log("layout sesion" , session)
  if (!session?.authenticated || !session?.user) {
    redirect("/login");
  }

  return <>{children}</>;
}

