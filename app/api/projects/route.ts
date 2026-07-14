import { NextResponse } from "next/server";
import { readJsonFile, writeJsonFile } from "@/lib/api-data";

export async function GET() {
  const projects = await readJsonFile("projects.json", []);
  return NextResponse.json(projects);
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();

    if (!Array.isArray(payload)) {
      return NextResponse.json({ error: "Invalid projects payload" }, { status: 400 });
    }

    await writeJsonFile("projects.json", payload);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to save projects" }, { status: 500 });
  }
}
