import { createHash, createHmac, timingSafeEqual } from "crypto";

export const ADMIN_COOKIE = "ink-admin-session";
export const ADMIN_SESSION_SECONDS = 60 * 60 * 4;
const MIN_PASSWORD_LENGTH = 12;

// Server-only. There is deliberately no default: without a password, admin stays locked.
function getAdminPassword(): string | null {
  const password = process.env.ADMIN_PASSWORD ?? "";
  return password.length >= MIN_PASSWORD_LENGTH ? password : null;
}

export function isAdminConfigured(): boolean {
  return getAdminPassword() !== null;
}

function safeEqual(a: string, b: string): boolean {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(a), digest(b));
}

// Keyed on the password, so changing the password signs everyone out.
function sign(expires: string, password: string): string {
  return createHmac("sha256", `ink-admin-session:${password}`).update(expires).digest("hex");
}

export function checkAdminPassword(candidate: string): boolean {
  const password = getAdminPassword();
  return password !== null && safeEqual(candidate, password);
}

export function createAdminSession(now = Date.now()): string {
  const password = getAdminPassword();
  if (!password) throw new Error("ADMIN_PASSWORD is not configured");
  const expires = String(now + ADMIN_SESSION_SECONDS * 1000);
  return `${expires}.${sign(expires, password)}`;
}

export function isValidAdminSession(token: string | undefined, now = Date.now()): boolean {
  const password = getAdminPassword();
  if (!password || !token) return false;
  const [expires, signature, extra] = token.split(".");
  if (!expires || !signature || extra !== undefined || !/^\d+$/.test(expires)) return false;
  return safeEqual(signature, sign(expires, password)) && Number(expires) > now;
}
