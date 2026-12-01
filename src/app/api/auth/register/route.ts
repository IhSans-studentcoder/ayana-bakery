import { NextResponse } from "next/server";
import { createRecord, findOneRecord } from "@/lib/apps-script";
import { handleApiError } from "@/lib/api-response";
import { hashPassword } from "@/lib/auth";
import type { RoleRecord, UserRecord } from "@/lib/types";
import { isValidEmail } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim().toLowerCase();
    const password = String(body?.password || "");

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json(
        { error: "Nama lengkap minimal 2 karakter dan maksimal 80 karakter." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Format alamat email tidak valid." },
        { status: 400 }
      );
    }

    if (password.length < 6 || password.length > 100) {
      return NextResponse.json(
        { error: "Password minimal 6 karakter." },
        { status: 400 }
      );
    }

    const existing = await findOneRecord<UserRecord>(
      "Users",
      "email",
      email,
      true
    );
    if (existing) {
      return NextResponse.json(
        {
          error:
            "Email sudah terdaftar. Silakan masuk atau gunakan email lain.",
        },
        { status: 409 }
      );
    }

    const userRole = await findOneRecord<RoleRecord>(
      "Roles",
      "name",
      "user",
      true
    );
    if (!userRole) {
      return NextResponse.json(
        {
          error:
            "Role standar 'user' belum tersedia di Spreadsheet. Jalankan initTables() terlebih dahulu.",
        },
        { status: 500 }
      );
    }

    const passwordHash = await hashPassword(password);
    const created = await createRecord<UserRecord>("Users", {
      name,
      email,
      password_hash: passwordHash,
      role_id: userRole.id,
      status: "active",
    });

    return NextResponse.json(
      {
        message: "Pendaftaran berhasil! Silakan masuk dengan akun Anda.",
        user: {
          id: created.id,
          name: created.name,
          email: created.email,
          role_id: created.role_id,
          role_name: "user",
          status: created.status,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return handleApiError(err);
  }
}
