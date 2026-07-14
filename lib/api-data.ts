import { promises as fs } from "fs";
import path from "path";

const contentDir = path.join(process.cwd(), "content");

export async function readJsonFile<T>(fileName: string, fallback: T): Promise<T> {
  const filePath = path.join(contentDir, fileName);

  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function writeJsonFile(fileName: string, data: unknown): Promise<void> {
  const filePath = path.join(contentDir, fileName);

  await fs.mkdir(contentDir, { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}
