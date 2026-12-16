import { cookies } from "next/headers";
import { signToken, verifyToken } from "./token";
import { SESSION_COOKIE, SESSION_MAX_AGE_SECONDS } from "./constants";
import type { UserRole } from "@/lib/types/user";

export interface SessionPayload {
  userId: string;
  name: string;
  email: string;
  role: UserRole;
  exp: number;
}

export function createSessionToken(
  user: Omit<SessionPayload, "exp">,
): string {
  const exp = Date.now() + SESSION_MAX_AGE_SECONDS * 1000;
  return signToken({ ...user, exp });
}

export function readSessionToken(token: string): SessionPayload | null {
  const payload = verifyToken<SessionPayload>(token);
  if (!payload || payload.exp < Date.now()) return null;
  return payload;
}

export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return readSessionToken(token);
}

export async function setSessionCookie(token: string): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}
