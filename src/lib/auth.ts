import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import { cookies } from "next/headers";
import { getRecordById, listRecords } from "./apps-script";
import {
  SESSION_COOKIE_NAME,
  getJwtSecretBytes,
  verifySessionToken,
} from "./session";
import type { RoleRecord, SafeUser, SessionPayload, UserRecord } from "./types";

export { SESSION_COOKIE_NAME, verifySessionToken };

const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7; // 7 hari

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  if (!hash) return false;
  return bcrypt.compare(password, hash);
}

export async function signSessionToken(
  payload: SessionPayload
): Promise<string> {
  return new SignJWT({
    email: payload.email,
    name: payload.name,
    role: payload.role,
    roleId: payload.roleId,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(getJwtSecretBytes());
}

export async function getSessionFromCookies(): Promise<SessionPayload | null> {
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export function getSessionCookieOptions() {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  };
}

export async function getCurrentVerifiedUser(): Promise<SafeUser | null> {
  const session = await getSessionFromCookies();
  if (!session) return null;

  try {
    const user = await getRecordById<UserRecord>("Users", session.sub);
    if (!user || user.status !== "active") {
      return null;
    }

    const roles = await listRecords<RoleRecord>("Roles");
    const roleObj = roles.find((r) => r.id === user.role_id);
    const roleName = (roleObj?.name || session.role || "user").toLowerCase();

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role_id: user.role_id,
      role_name: roleName,
      status: user.status,
      created_at: user.created_at,
      updated_at: user.updated_at,
    };
  } catch {
    return null;
  }
}

export async function requireAuthenticatedUser(): Promise<SafeUser> {
  const user = await getCurrentVerifiedUser();
  if (!user) {
    throw new AuthError("Silakan masuk terlebih dahulu.", 401);
  }
  return user;
}

export async function requireAdminUser(): Promise<SafeUser> {
  const user = await requireAuthenticatedUser();
  if (user.role_name.toLowerCase() !== "admin") {
    throw new AuthError("Akses ditolak. Khusus administrator.", 403);
  }
  return user;
}

export class AuthError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 401) {
    super(message);
    this.name = "AuthError";
    this.statusCode = statusCode;
  }
}
