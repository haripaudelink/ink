import { contentHandlers, isRecord } from "@/lib/content-api";

const required = ["id", "title", "slug", "category", "shortDescription", "fullDescription", "image", "year"];

export const { GET, POST } = contentHandlers("projects.json", (data) => {
  if (!Array.isArray(data) || data.length === 0) return "The project list is empty or invalid.";
  const slugs = new Set<unknown>();
  for (const project of data) {
    if (!isRecord(project) || required.some((field) => typeof project[field] !== "string")) {
      return "A project is missing a required field.";
    }
    if (!project.title || !project.slug || !project.image) {
      return `"${project.title || "Untitled project"}" needs a title, a slug and an image.`;
    }
    if (slugs.has(project.slug)) return `Two projects use the slug "${project.slug}".`;
    slugs.add(project.slug);
  }
  return null;
});
