import { redirect } from "next/navigation";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { getCurrentVerifiedUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getCurrentVerifiedUser();

  if (!user) {
    redirect("/login?redirect=/dashboard");
  }

  if (user.role_name.toLowerCase() !== "admin") {
    redirect("/akun?denied=1");
  }

  return <DashboardShell currentUser={user} />;
}
