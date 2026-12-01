import { jwtVerify } from "jose";
import type { SessionPayload } from "./types";

export const SESSION_COOKIE_NAME = "ayana_session";

export function getJwtSecretBytes(): Uint8Array {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret || secret.length < 16) {
    throw new Error(
      "JWT_SECRET belum diatur dengan benar di environment variable (minimal 16 karakter)."
    );
  }
  return new TextEncoder().encode(secret);
}

export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecretBytes());
    if (!payload.sub || !payload.email || !payload.role) {
      return null;
    }
    return {
      sub: String(payload.sub),
      email: String(payload.email),
      name: String(payload.name || ""),
      role: String(payload.role),
      roleId: String(payload.roleId || ""),
    };
  } catch {
    return null;
  }
}
