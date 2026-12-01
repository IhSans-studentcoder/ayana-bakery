import { NextResponse } from "next/server";
import { findOneRecord, listRecords } from "@/lib/apps-script";
import { handleApiError } from "@/lib/api-response";
import {
  getSessionCookieOptions,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth";
import type { RoleRecord, UserRecord } from "@/lib/types";
import { isValidEmail } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const email = String(body?.email || "").trim().toLowerCase();
    const password = String(body?.password || "");

    if (!isValidEmail(email) || !password) {
      return NextResponse.json(
        { error: "Masukkan email dan password yang valid." },
        { status: 400 }
      );
    }

    const user = await findOneRecord<UserRecord>("Users", "email", email, true);
    if (!user) {
      return NextResponse.json(
        { error: "Email atau password salah." },
        { status: 401 }
      );
    }

    const passwordValid = await verifyPassword(password, user.password_hash);
    if (!passwordValid) {
      return NextResponse.json(
        { error: "Email atau password salah." },
        { status: 401 }
      );
    }

    if (user.status !== "active") {
      return NextResponse.json(
        {
          error:
            "Akun Anda sedang dinonaktifkan. Silakan hubungi admin Ayana Bakery.",
        },
        { status: 403 }
      );
    }

    const roles = await listRecords<RoleRecord>("Roles");
    const roleObj = roles.find((r) => r.id === user.role_id);
    const roleName = (roleObj?.name || "user").toLowerCase();

    const token = await signSessionToken({
      sub: user.id,
      email: user.email,
      name: user.name,
      role: roleName,
      roleId: user.role_id,
    });

    const response = NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role_id: user.role_id,
        role_name: roleName,
        status: user.status,
      },
    });

    response.cookies.set(getSessionCookieOptions().name, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: getSessionCookieOptions().maxAge,
    });

    return response;
  } catch (err) {
    return handleApiError(err);
  }
}
