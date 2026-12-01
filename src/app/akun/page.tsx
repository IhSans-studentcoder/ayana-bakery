import { redirect } from "next/navigation";
import AccountProfileClient from "@/components/AccountProfileClient";
import { getCurrentVerifiedUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AccountPage({
  searchParams,
}: {
  searchParams: { denied?: string };
}) {
  const user = await getCurrentVerifiedUser();
  if (!user) {
    redirect("/login?redirect=/akun");
  }

  return (
    <AccountProfileClient
      initialUser={user}
      accessDenied={searchParams?.denied === "1"}
    />
  );
}
