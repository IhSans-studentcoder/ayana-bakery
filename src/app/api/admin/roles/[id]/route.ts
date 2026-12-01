import { NextResponse } from "next/server";
import {
  deleteRecord,
  getRecordById,
  listRecords,
  updateRecord,
} from "@/lib/apps-script";
import { handleApiError } from "@/lib/api-response";
import { requireAdminUser } from "@/lib/auth";
import type { RoleRecord, UserRecord } from "@/lib/types";
import { parsePermissions, toBoolean } from "@/lib/validation";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdminUser();
    const roleId = params.id;
    const body = await request.json().catch(() => null);

    const existing = await getRecordById<RoleRecord>("Roles", roleId);
    if (!existing) {
      return NextResponse.json(
        { error: "Role tidak ditemukan." },
        { status: 404 }
      );
    }

    const isSystem = toBoolean(existing.is_system);
    const updates: Record<string, unknown> = {};

    if (body?.name !== undefined) {
      const nextName = String(body.name)
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "_");
      if (isSystem && nextName !== existing.name.toLowerCase()) {
        return NextResponse.json(
          { error: "Nama role bawaan sistem tidak boleh diubah." },
          { status: 400 }
        );
      }
      if (!/^[a-z0-9_-]{2,30}$/.test(nextName)) {
        return NextResponse.json(
          {
            error:
              "Nama role harus 2-30 karakter (huruf kecil, angka, tanda hubung, atau garis bawah).",
          },
          { status: 400 }
        );
      }
      const allRoles = await listRecords<RoleRecord>("Roles");
      if (
        allRoles.some(
          (r) => r.id !== roleId && r.name.toLowerCase() === nextName
        )
      ) {
        return NextResponse.json(
          { error: `Role "${nextName}" sudah digunakan.` },
          { status: 409 }
        );
      }
      updates.name = nextName;
    }

    if (body?.description !== undefined) {
      updates.description = String(body.description).trim();
    }

    if (body?.permissions !== undefined) {
      if (isSystem && existing.name.toLowerCase() === "admin") {
        return NextResponse.json(
          { error: "Hak akses role admin bawaan tidak boleh dikurangi." },
          { status: 400 }
        );
      }
      updates.permissions = parsePermissions(body.permissions).join(",");
    }

    const updated = await updateRecord<RoleRecord>("Roles", roleId, updates);
    return NextResponse.json({
      role: {
        ...updated,
        is_system: toBoolean(updated.is_system),
      },
    });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdminUser();
    const roleId = params.id;

    const existing = await getRecordById<RoleRecord>("Roles", roleId);
    if (!existing) {
      return NextResponse.json(
        { error: "Role tidak ditemukan." },
        { status: 404 }
      );
    }

    if (toBoolean(existing.is_system)) {
      return NextResponse.json(
        { error: "Role bawaan sistem tidak boleh dihapus." },
        { status: 400 }
      );
    }

    const users = await listRecords<UserRecord>("Users");
    if (users.some((u) => u.role_id === roleId)) {
      return NextResponse.json(
        {
          error:
            "Role masih digunakan oleh user. Pindahkan role user tersebut terlebih dahulu.",
        },
        { status: 400 }
      );
    }

    await deleteRecord("Roles", roleId);
    return NextResponse.json({ deleted: true, id: roleId });
  } catch (err) {
    return handleApiError(err);
  }
}
