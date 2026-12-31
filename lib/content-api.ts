import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, isValidAdminSession } from "@/lib/admin-auth";
import { ContentStoreError, readContent, writeContent, type ContentFile } from "@/lib/content-store";

const unauthorized = () => NextResponse.json({ error: "Please log in again." }, { status: 401 });
const isAdmin = (request: NextRequest) => isValidAdminSession(request.cookies.get(ADMIN_COOKIE)?.value);

function failure(error: unknown) {
  if (error instanceof ContentStoreError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  console.error(error);
  return NextResponse.json({ error: "Something went wrong. Your changes were not saved." }, { status: 500 });
}

/** Admin-only GET and POST handlers for one content file. `validate` returns an error message or null. */
export function contentHandlers(file: ContentFile, validate: (data: unknown) => string | null) {
  return {
    async GET(request: NextRequest) {
      if (!isAdmin(request)) return unauthorized();
      try {
        return NextResponse.json(await readContent(file));
      } catch (error) {
        return failure(error);
      }
    },
    async POST(request: NextRequest) {
      if (!isAdmin(request)) return unauthorized();
      const body = await request.json().catch(() => null);
      const problem = body ? validate(body.data) : "Invalid request.";
      if (problem) return NextResponse.json({ error: problem }, { status: 400 });
      try {
        const version = typeof body.version === "string" ? body.version : null;
        return NextResponse.json(await writeContent(file, body.data, version));
      } catch (error) {
        return failure(error);
      }
    },
  };
}

export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
