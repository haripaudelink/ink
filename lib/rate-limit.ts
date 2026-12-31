type Entry = { count: number; resetAt: number };
const entries = new Map<string, Entry>();

// Best effort: each server instance keeps its own counts.
export function isRateLimited(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  if (entries.size > 5000) {
    for (const [k, entry] of entries) if (entry.resetAt <= now) entries.delete(k);
  }
  const entry = entries.get(key);
  if (!entry || entry.resetAt <= now) {
    entries.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}

export function clientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
}
