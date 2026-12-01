import { NextResponse } from "next/server";
import { createRecord, listRecords } from "@/lib/apps-script";
import { handleApiError } from "@/lib/api-response";
import { requireAdminUser } from "@/lib/auth";
import type { RoleRecord } from "@/lib/types";
import { parsePermissions, toBoolean } from "@/lib/validation";

export async function GET() {
  try {
    await requireAdminUser();
    const roles = await listRecords<RoleRecord>("Roles");
    return NextResponse.json({
      roles: roles.map((r) => ({
        ...r,
        is_system: toBoolean(r.is_system),
        permissions: parsePermissions(r.permissions).join(","),
      })),
    });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  try {
    await requireAdminUser();
    const body = await request.json().catch(() => null);

    const name = String(body?.name || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "_");
    const description = String(body?.description || "").trim();
    const permissions = parsePermissions(body?.permissions).join(",");

    if (!/^[a-z0-9_-]{2,30}$/.test(name)) {
      return NextResponse.json(
        {
          error:
            "Nama role harus 2-30 karakter (huruf kecil, angka, tanda hubung, atau garis bawah).",
        },
        { status: 400 }
      );
    }

    const existingRoles = await listRecords<RoleRecord>("Roles");
    if (existingRoles.some((r) => r.name.toLowerCase() === name)) {
      return NextResponse.json(
        { error: `Role "${name}" sudah ada.` },
        { status: 409 }
      );
    }

    const created = await createRecord<RoleRecord>("Roles", {
      name,
      description: description || `Role kustom ${name}`,
      permissions: permissions || "profile:read",
      is_system: false,
    });

    return NextResponse.json(
      {
        role: {
          ...created,
          is_system: false,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return handleApiError(err);
  }
}
