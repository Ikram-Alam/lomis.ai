import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "bucky_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

function sign(value: string): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET environment variable is not set.");
  }
  return crypto.createHmac("sha256", secret).update(value).digest("hex");
}

function timingSafeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyCredentials(id: string, password: string): boolean {
  const validId = process.env.ADMIN_ID ?? "";
  const validPassword = process.env.ADMIN_PASSWORD ?? "";
  return timingSafeEqual(id, validId) && timingSafeEqual(password, validPassword);
}

export async function createSession(): Promise<void> {
  const expires = Date.now() + SESSION_TTL_SECONDS * 1000;
  const payload = String(expires);
  const token = `${payload}.${sign(payload)}`;
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return false;

  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  if (!timingSafeEqual(sign(payload), signature)) return false;

  return Date.now() < Number(payload);
}
