import { contentHandlers, isRecord } from "@/lib/content-api";

const heroFields = ["eyebrow", "title", "description", "primaryCta", "secondaryCta"];

export const { GET, POST } = contentHandlers("site-content.json", (data) => {
  if (!isRecord(data)) return "Invalid content.";
  const hero = data.hero;
  if (!isRecord(hero) || heroFields.some((field) => typeof hero[field] !== "string")) {
    return "The hero section is incomplete.";
  }
  if (!isRecord(data.contact) || !["navLinks", "services", "heroStats", "team"].every((key) => Array.isArray(data[key]))) {
    return "Some site content is missing. Reload the editor and try again.";
  }
  return null;
});
