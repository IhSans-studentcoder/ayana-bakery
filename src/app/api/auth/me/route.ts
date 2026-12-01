import { NextResponse } from "next/server";
import { getRecordById, updateRecord } from "@/lib/apps-script";
import { handleApiError } from "@/lib/api-response";
import {
  getCurrentVerifiedUser,
  hashPassword,
  requireAuthenticatedUser,
  verifyPassword,
} from "@/lib/auth";
import type { UserRecord } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentVerifiedUser();
  return NextResponse.json({ user });
}

export async function PATCH(request: Request) {
  try {
    const currentUser = await requireAuthenticatedUser();
    const body = await request.json().catch(() => null);

    const name = body?.name !== undefined ? String(body.name).trim() : undefined;
    const currentPassword =
      body?.currentPassword !== undefined ? String(body.currentPassword) : "";
    const newPassword =
      body?.newPassword !== undefined ? String(body.newPassword) : "";

    const updates: Record<string, unknown> = {};

    if (name !== undefined) {
      if (name.length < 2 || name.length > 80) {
        return NextResponse.json(
          { error: "Nama lengkap harus antara 2 hingga 80 karakter." },
          { status: 400 }
        );
      }
      updates.name = name;
    }

    if (newPassword) {
      if (newPassword.length < 6 || newPassword.length > 100) {
        return NextResponse.json(
          { error: "Password baru minimal 6 karakter." },
          { status: 400 }
        );
      }
      if (!currentPassword) {
        return NextResponse.json(
          { error: "Masukkan password saat ini untuk mengganti password." },
          { status: 400 }
        );
      }

      const fullUser = await getRecordById<UserRecord>("Users", currentUser.id);
      if (!fullUser) {
        return NextResponse.json(
          { error: "Akun tidak ditemukan." },
          { status: 404 }
        );
      }

      const valid = await verifyPassword(currentPassword, fullUser.password_hash);
      if (!valid) {
        return NextResponse.json(
          { error: "Password saat ini tidak sesuai." },
          { status: 400 }
        );
      }

      updates.password_hash = await hashPassword(newPassword);
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { error: "Tidak ada perubahan yang dikirim." },
        { status: 400 }
      );
    }

    const updated = await updateRecord<UserRecord>(
      "Users",
      currentUser.id,
      updates
    );

    return NextResponse.json({
      message: newPassword
        ? "Password berhasil diperbarui."
        : "Profil berhasil diperbarui.",
      user: {
        ...currentUser,
        name: updated.name,
        updated_at: updated.updated_at,
      },
    });
  } catch (err) {
    return handleApiError(err);
  }
}
