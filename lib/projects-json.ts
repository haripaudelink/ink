import projectsJson from '@/content/projects.json';

export type ProjectData = {
  id: string;
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  secondImage?: string;
  year: string;
  client?: string;
  location?: string;
  duration?: string;
  scope?: string;
  objectives?: string[];
};

export const majorProjects: ProjectData[] = projectsJson as ProjectData[];
export const allProjects: ProjectData[] = [...majorProjects];

export function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function getProjectBySlug(slug: string) {
  return allProjects.find((project) => project.slug === slug);
}
