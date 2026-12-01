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

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const adminUser = await requireAdminUser();
    const targetId = params.id;
    const body = await request.json().catch(() => null);

    const [targetUser, allUsers, roles] = await Promise.all([
      getRecordById<UserRecord>("Users", targetId),
      listRecords<UserRecord>("Users"),
      listRecords<RoleRecord>("Roles"),
    ]);

    if (!targetUser) {
      return NextResponse.json(
        { error: "User tidak ditemukan." },
        { status: 404 }
      );
    }

    const adminRoleIds = new Set(
      roles
        .filter((r) => r.name.toLowerCase() === "admin")
        .map((r) => r.id)
    );
    const activeAdmins = allUsers.filter(
      (u) => adminRoleIds.has(u.role_id) && u.status === "active"
    );
    const targetIsAdmin = adminRoleIds.has(targetUser.role_id);

    const updates: Record<string, unknown> = {};

    if (body?.name !== undefined) {
      const cleanName = String(body.name).trim();
      if (cleanName.length < 2 || cleanName.length > 80) {
        return NextResponse.json(
          { error: "Nama harus antara 2 hingga 80 karakter." },
          { status: 400 }
        );
      }
      updates.name = cleanName;
    }

    if (body?.role_id !== undefined) {
      const nextRoleId = String(body.role_id).trim();
      const validRole = roles.find((r) => r.id === nextRoleId);
      if (!validRole) {
        return NextResponse.json(
          { error: "Role yang dipilih tidak valid." },
          { status: 400 }
        );
      }

      if (
        targetId === adminUser.id &&
        validRole.name.toLowerCase() !== "admin"
      ) {
        return NextResponse.json(
          { error: "Anda tidak dapat menurunkan role akun Anda sendiri." },
          { status: 400 }
        );
      }

      if (
        targetIsAdmin &&
        validRole.name.toLowerCase() !== "admin" &&
        targetUser.status === "active" &&
        activeAdmins.length <= 1
      ) {
        return NextResponse.json(
          { error: "Tidak dapat mengubah role admin terakhir yang aktif." },
          { status: 400 }
        );
      }

      updates.role_id = nextRoleId;
    }

    if (body?.status !== undefined) {
      const nextStatus = String(body.status).trim().toLowerCase();
      if (nextStatus !== "active" && nextStatus !== "inactive") {
        return NextResponse.json(
          { error: "Status user harus 'active' atau 'inactive'." },
          { status: 400 }
        );
      }

      if (targetId === adminUser.id && nextStatus !== "active") {
        return NextResponse.json(
          { error: "Anda tidak dapat menonaktifkan akun Anda sendiri." },
          { status: 400 }
        );
      }

      if (
        targetIsAdmin &&
        nextStatus !== "active" &&
        targetUser.status === "active" &&
        activeAdmins.length <= 1
      ) {
        return NextResponse.json(
          { error: "Tidak dapat menonaktifkan admin terakhir." },
          { status: 400 }
        );
      }

      updates.status = nextStatus;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { error: "Tidak ada data yang diperbarui." },
        { status: 400 }
      );
    }

    const updated = await updateRecord<UserRecord>("Users", targetId, updates);
    const updatedRole = roles.find((r) => r.id === updated.role_id);

    return NextResponse.json({
      user: {
        id: updated.id,
        name: updated.name,
        email: updated.email,
        role_id: updated.role_id,
        role_name: updatedRole?.name || "user",
        status: updated.status,
        created_at: updated.created_at,
        updated_at: updated.updated_at,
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
    const adminUser = await requireAdminUser();
    const targetId = params.id;

    if (targetId === adminUser.id) {
      return NextResponse.json(
        { error: "Anda tidak dapat menghapus akun Anda sendiri." },
        { status: 400 }
      );
    }

    const [targetUser, allUsers, roles] = await Promise.all([
      getRecordById<UserRecord>("Users", targetId),
      listRecords<UserRecord>("Users"),
      listRecords<RoleRecord>("Roles"),
    ]);

    if (!targetUser) {
      return NextResponse.json(
        { error: "User tidak ditemukan." },
        { status: 404 }
      );
    }

    const adminRoleIds = new Set(
      roles
        .filter((r) => r.name.toLowerCase() === "admin")
        .map((r) => r.id)
    );
    const activeAdmins = allUsers.filter(
      (u) => adminRoleIds.has(u.role_id) && u.status === "active"
    );

    if (
      adminRoleIds.has(targetUser.role_id) &&
      targetUser.status === "active" &&
      activeAdmins.length <= 1
    ) {
      return NextResponse.json(
        { error: "Tidak dapat menghapus admin terakhir." },
        { status: 400 }
      );
    }

    await deleteRecord("Users", targetId);
    return NextResponse.json({ deleted: true, id: targetId });
  } catch (err) {
    return handleApiError(err);
  }
}
