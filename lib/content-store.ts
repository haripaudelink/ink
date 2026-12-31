import { promises as fs } from "fs";
import path from "path";

export type ContentFile = "site-content.json" | "projects.json";
export type StoredFile = { data: unknown; version: string | null };

export class ContentStoreError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

const localPath = (file: ContentFile) => path.join(process.cwd(), "content", file);

function github() {
  const token = process.env.GITHUB_CONTENT_TOKEN;
  const repo = process.env.GITHUB_CONTENT_REPO;
  if (!token || !repo) return null;
  const branch = process.env.GITHUB_CONTENT_BRANCH || "main";
  return {
    branch,
    url: (file: ContentFile) => `https://api.github.com/repos/${repo}/contents/content/${file}`,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
      "User-Agent": "ink-website",
    },
  };
}

export async function readContent(file: ContentFile): Promise<StoredFile> {
  const gh = github();
  if (!gh) return { data: JSON.parse(await fs.readFile(localPath(file), "utf8")), version: null };

  const response = await fetch(`${gh.url(file)}?ref=${encodeURIComponent(gh.branch)}`, {
    headers: gh.headers,
    cache: "no-store",
  });
  if (!response.ok) {
    console.error(`GitHub content read failed (${response.status})`);
    throw new ContentStoreError("Could not load the saved content from GitHub.", 502);
  }
  const body = (await response.json()) as { content: string; sha: string };
  return { data: JSON.parse(Buffer.from(body.content, "base64").toString("utf8")), version: body.sha };
}

// Hosts such as Vercel have a read-only disk, so there a save is a commit to the
// repository, which then triggers a new deployment.
export async function writeContent(
  file: ContentFile,
  data: unknown,
  version: string | null,
): Promise<{ version: string | null; published: boolean }> {
  const text = `${JSON.stringify(data, null, 2)}\n`;
  const gh = github();

  if (!gh) {
    if (process.env.VERCEL) {
      throw new ContentStoreError("Saving is not set up on this site yet. Your changes were not saved.", 503);
    }
    await fs.writeFile(localPath(file), text, "utf8");
    return { version: null, published: false };
  }

  if (!version) throw new ContentStoreError("Please reload the editor before saving.", 409);
  const response = await fetch(gh.url(file), {
    method: "PUT",
    headers: gh.headers,
    body: JSON.stringify({
      message: `Update ${file} from the content editor`,
      content: Buffer.from(text, "utf8").toString("base64"),
      sha: version,
      branch: gh.branch,
    }),
  });
  if (response.status === 409) {
    throw new ContentStoreError("Someone else saved changes first. Reload the editor and try again.", 409);
  }
  if (!response.ok) {
    console.error(`GitHub content save failed (${response.status})`);
    throw new ContentStoreError("GitHub did not accept the save. Your changes were not saved.", 502);
  }
  const body = (await response.json()) as { content: { sha: string } };
  return { version: body.content.sha, published: true };
}
