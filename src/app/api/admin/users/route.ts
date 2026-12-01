import { NextResponse } from "next/server";
import { listRecords } from "@/lib/apps-script";
import { handleApiError } from "@/lib/api-response";
import { requireAdminUser } from "@/lib/auth";
import type { RoleRecord, SafeUser, UserRecord } from "@/lib/types";

export async function GET() {
  try {
    await requireAdminUser();

    const [users, roles] = await Promise.all([
      listRecords<UserRecord>("Users"),
      listRecords<RoleRecord>("Roles"),
    ]);

    const roleMap = new Map(roles.map((r) => [r.id, r.name]));

    const safeUsers: SafeUser[] = users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role_id: u.role_id,
      role_name: roleMap.get(u.role_id) || "user",
      status: u.status || "active",
      created_at: u.created_at,
      updated_at: u.updated_at,
    }));

    return NextResponse.json({ users: safeUsers });
  } catch (err) {
    return handleApiError(err);
  }
}
