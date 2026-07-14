import { NextResponse } from "next/server";
import { readJsonFile, writeJsonFile } from "@/lib/api-data";

export async function GET() {
  const content = await readJsonFile("site-content.json", {});
  return NextResponse.json(content);
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();

    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return NextResponse.json({ error: "Invalid content payload" }, { status: 400 });
    }

    await writeJsonFile("site-content.json", payload);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to save content" }, { status: 500 });
  }
}
