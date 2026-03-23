import { redirect } from "next/navigation";
import { getAuthUserId } from "@/lib/supabase/auth-helpers";

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const userId = await getAuthUserId();
  if (!userId) {
    redirect("/auth");
  }
  return children;
}
