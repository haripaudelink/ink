"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type ProjectData = {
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

type ContentData = {
  companyName: string;
  companyTagline: string;
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
};

const defaultContent: ContentData = {
  companyName: "INK Consult Pvt. Ltd.",
  companyTagline: "Engineering Consultancy",
  hero: {
    eyebrow: "Consulting Solution",
    title: "Transforming Challenges Into Sustainable Solutions",
    description:
      "A trusted engineering consulting firm delivering innovative solutions in water resources, infrastructure, environmental studies, and capacity building. We combine technical excellence with local expertise to build a more resilient future.",
    primaryCta: "Start Your Project",
    secondaryCta: "View Our Work",
  },
};

const emptyProject: ProjectData = {
  id: "new",
  title: "New Project",
  slug: "new-project",
  category: "Uncategorized",
  shortDescription: "Short description for the project.",
  fullDescription: "Full description for the new project.",
  image: "https://picsum.photos/seed/newproject/1200/800",
  secondImage: "https://picsum.photos/seed/newprojectb/1200/800",
  year: "2026",
  client: "Client name",
  location: "Project location",
  duration: "Duration details",
  scope: "Scope of work.",
  objectives: ["Objective 1", "Objective 2"],
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

type ApiResult = { data?: unknown; version: string | null; published?: boolean };

async function callApi(url: string, body?: unknown): Promise<ApiResult> {
  const response = await fetch(
    url,
    body === undefined
      ? { cache: "no-store" }
      : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) },
  );
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) throw new Error(result?.error ?? "The server did not respond correctly.");
  return result;
}

const errorMessage = (error: unknown, fallback: string) =>
  error instanceof Error && error.message ? error.message : fallback;

const sortProjectsByDate = (a: ProjectData, b: ProjectData) => {
  const yearA = Number(a.year) || 0;
  const yearB = Number(b.year) || 0;
  if (yearA !== yearB) return yearB - yearA;
  return Number(b.id) - Number(a.id);
};

export default function ContentEditorPage() {
  const [content, setContent] = useState<ContentData>(defaultContent);
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const [status, setStatus] = useState("Loading admin data...");
  const [projectStatus, setProjectStatus] = useState("");

  const [contentVersion, setContentVersion] = useState<string | null>(null);
  const [projectsVersion, setProjectsVersion] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const [contentFile, projectsFile] = await Promise.all([
          callApi("/api/content"),
          callApi("/api/projects"),
        ]);
        setContent(contentFile.data as ContentData);
        setContentVersion(contentFile.version);
        setProjects([...(projectsFile.data as ProjectData[])].sort(sortProjectsByDate));
        setProjectsVersion(projectsFile.version);
        setLoaded(true);
        setStatus("Admin data loaded. Edit the fields and save your changes.");
      } catch (error) {
        setStatus(errorMessage(error, "Failed to load admin data. Please refresh the page."));
      }
    };

    load();
  }, []);

  const save = async (
    url: string,
    data: unknown,
    version: string | null,
    setVersion: (version: string | null) => void,
    report: (message: string) => void,
  ) => {
    setSaving(true);
    report("Saving...");
    try {
      const result = await callApi(url, { data, version });
      setVersion(result.version);
      report(result.published ? "Saved. The live site updates in a few minutes." : "Saved to the content files.");
    } catch (error) {
      report(errorMessage(error, "Saving failed. Your changes were not saved."));
    }
    setSaving(false);
  };

  const saveContent = () => save("/api/content", content, contentVersion, setContentVersion, setStatus);

  const saveProjects = () => {
    const cleaned = projects.map((project) => ({
      ...project,
      objectives: project.objectives?.map((item) => item.trim()).filter(Boolean),
    }));
    return save("/api/projects", cleaned, projectsVersion, setProjectsVersion, setProjectStatus);
  };

  const logOut = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.assign("/admin");
  };

  const updateProject = (index: number, updated: Partial<ProjectData>) => {
    setProjects((current) =>
      current.map((project, idx) => (idx === index ? { ...project, ...updated } : project)),
    );
  };

  const addProject = () => {
    const nextProject: ProjectData = {
      ...emptyProject,
      id: String(Date.now()),
      title: `New Project ${projects.length + 1}`,
      slug: `new-project-${projects.length + 1}`,
    };
    setProjects((current) => [nextProject, ...current]);
    setSelectedProjectIndex(0);
    setProjectStatus("New project added to the top. Save projects to persist.");
  };

  const deleteProject = (index: number) => {
    setProjects((current) => current.filter((_, idx) => idx !== index));
    setSelectedProjectIndex((current) => Math.max(0, Math.min(current - 1, projects.length - 2)));
    setProjectStatus("Project removed. Save projects to persist.");
  };

  const selectedProject = projects[selectedProjectIndex];

  const projectObjectives = selectedProject?.objectives?.join("\n") ?? "";

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-slate-100">
      <div className="mx-auto grid max-w-7xl gap-8">
        <div className="flex flex-col gap-6 rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Protected admin panel</p>
              <h1 className="mt-3 text-4xl font-semibold">Manage site content and projects</h1>
              <p className="mt-3 max-w-3xl text-slate-400">
                Use this admin editor to update hero fields and manage the published project list without editing code directly.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-950 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-800"
            >
              Back to site
            </Link>
            <button
              type="button"
              onClick={logOut}
              className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-950 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-800"
            >
              Log out
            </button>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
            <div className="space-y-6">
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold">Hero section</h2>
                    <p className="mt-1 text-sm text-slate-500">Update the main banner text and action buttons.</p>
                  </div>
                  <button
                    onClick={saveContent}
                    disabled={!loaded || saving}
                    className="rounded-full bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-500"
                  >
                    Save content
                  </button>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <label className="space-y-2 text-sm">
                    <span className="font-medium text-slate-300">Company name</span>
                    <input
                      value={content.companyName}
                      onChange={(e) => setContent({ ...content, companyName: e.target.value })}
                      className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                    />
                  </label>
                  <label className="space-y-2 text-sm">
                    <span className="font-medium text-slate-300">Company tagline</span>
                    <input
                      value={content.companyTagline}
                      onChange={(e) => setContent({ ...content, companyTagline: e.target.value })}
                      className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                    />
                  </label>
                  <label className="space-y-2 text-sm">
                    <span className="font-medium text-slate-300">Hero eyebrow</span>
                    <input
                      value={content.hero.eyebrow}
                      onChange={(e) => setContent({ ...content, hero: { ...content.hero, eyebrow: e.target.value } })}
                      className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                    />
                  </label>
                  <label className="space-y-2 text-sm">
                    <span className="font-medium text-slate-300">Hero title</span>
                    <input
                      value={content.hero.title}
                      onChange={(e) => setContent({ ...content, hero: { ...content.hero, title: e.target.value } })}
                      className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                    />
                  </label>
                  <label className="space-y-2 text-sm md:col-span-2">
                    <span className="font-medium text-slate-300">Hero description</span>
                    <textarea
                      rows={4}
                      value={content.hero.description}
                      onChange={(e) => setContent({ ...content, hero: { ...content.hero, description: e.target.value } })}
                      className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                    />
                  </label>
                  <label className="space-y-2 text-sm">
                    <span className="font-medium text-slate-300">Primary CTA</span>
                    <input
                      value={content.hero.primaryCta}
                      onChange={(e) => setContent({ ...content, hero: { ...content.hero, primaryCta: e.target.value } })}
                      className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                    />
                  </label>
                  <label className="space-y-2 text-sm">
                    <span className="font-medium text-slate-300">Secondary CTA</span>
                    <input
                      value={content.hero.secondaryCta}
                      onChange={(e) => setContent({ ...content, hero: { ...content.hero, secondaryCta: e.target.value } })}
                      className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                    />
                  </label>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold">Project manager</h2>
                    <p className="mt-1 text-sm text-slate-500">Add, edit, or remove projects from the live portfolio.</p>
                  </div>
                  <button
                    onClick={addProject}
                    className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                  >
                    Add project
                  </button>
                </div>

                <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
                  <aside className="space-y-3 rounded-3xl border border-slate-800 bg-slate-950 p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Projects</h3>
                      <span className="rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-300">{projects.length}</span>
                    </div>
                    <div className="space-y-2 overflow-y-auto max-h-[40rem] pr-2">
                      {projects.map((project, index) => (
                        <div
                          key={project.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setSelectedProjectIndex(index)}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                              event.preventDefault();
                              setSelectedProjectIndex(index);
                            }
                          }}
                          className={`w-full rounded-2xl px-4 py-3 text-left transition ${
                            index === selectedProjectIndex
                              ? 'border border-cyan-500 bg-cyan-500/10 text-white'
                              : 'border border-slate-800 bg-slate-950 text-slate-200 hover:border-slate-700 hover:bg-slate-900'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="truncate text-sm font-semibold">{project.title}</div>
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation();
                                deleteProject(index);
                              }}
                              className="rounded-full bg-rose-500/10 px-3 py-1 text-xs text-rose-300 hover:bg-rose-500/20"
                            >
                              Delete
                            </button>
                          </div>
                          <p className="mt-1 truncate text-xs text-slate-400">{project.slug}</p>
                        </div>
                      ))}
                    </div>
                  </aside>

                  <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
                    {selectedProject ? (
                      <>
                        <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <h3 className="text-lg font-semibold">Edit project</h3>
                            <p className="mt-1 text-sm text-slate-500">Project fields will be saved to projects.json.</p>
                          </div>
                          <button
                            onClick={saveProjects}
                            disabled={!loaded || saving}
                            className="rounded-full bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-500"
                          >
                            Save projects
                          </button>
                        </div>

                        <div className="grid gap-4">
                          <label className="space-y-2 text-sm">
                            <span className="font-medium text-slate-300">Title</span>
                            <input
                              value={selectedProject.title}
                              onChange={(e) => updateProject(selectedProjectIndex, { title: e.target.value })}
                              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                            />
                          </label>
                          <label className="space-y-2 text-sm">
                            <span className="font-medium text-slate-300">Slug</span>
                            <div className="flex gap-2">
                              <input
                                value={selectedProject.slug}
                                onChange={(e) => updateProject(selectedProjectIndex, { slug: slugify(e.target.value) })}
                                className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                              />
                              <button
                                type="button"
                                onClick={() => updateProject(selectedProjectIndex, { slug: slugify(selectedProject.title) })}
                                className="rounded-full border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
                              >
                                Generate
                              </button>
                            </div>
                          </label>
                          <label className="space-y-2 text-sm">
                            <span className="font-medium text-slate-300">Category</span>
                            <input
                              value={selectedProject.category}
                              onChange={(e) => updateProject(selectedProjectIndex, { category: e.target.value })}
                              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                            />
                          </label>
                          <label className="space-y-2 text-sm">
                            <span className="font-medium text-slate-300">Short description</span>
                            <textarea
                              rows={2}
                              value={selectedProject.shortDescription}
                              onChange={(e) => updateProject(selectedProjectIndex, { shortDescription: e.target.value })}
                              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                            />
                          </label>
                          <label className="space-y-2 text-sm">
                            <span className="font-medium text-slate-300">Full description</span>
                            <textarea
                              rows={4}
                              value={selectedProject.fullDescription}
                              onChange={(e) => updateProject(selectedProjectIndex, { fullDescription: e.target.value })}
                              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                            />
                          </label>
                          <div className="grid gap-4 md:grid-cols-2">
                            <label className="space-y-2 text-sm">
                              <span className="font-medium text-slate-300">Image URL</span>
                              <input
                                value={selectedProject.image}
                                onChange={(e) => updateProject(selectedProjectIndex, { image: e.target.value })}
                                className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                              />
                            </label>
                            <label className="space-y-2 text-sm">
                              <span className="font-medium text-slate-300">Second image URL</span>
                              <input
                                value={selectedProject.secondImage || ""}
                                onChange={(e) => updateProject(selectedProjectIndex, { secondImage: e.target.value })}
                                className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                              />
                            </label>
                          </div>
                          <div className="grid gap-4 md:grid-cols-3">
                            <label className="space-y-2 text-sm">
                              <span className="font-medium text-slate-300">Year</span>
                              <input
                                value={selectedProject.year}
                                onChange={(e) => updateProject(selectedProjectIndex, { year: e.target.value })}
                                className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                              />
                            </label>
                            <label className="space-y-2 text-sm">
                              <span className="font-medium text-slate-300">Client</span>
                              <input
                                value={selectedProject.client || ""}
                                onChange={(e) => updateProject(selectedProjectIndex, { client: e.target.value })}
                                className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                              />
                            </label>
                            <label className="space-y-2 text-sm">
                              <span className="font-medium text-slate-300">Location</span>
                              <input
                                value={selectedProject.location || ""}
                                onChange={(e) => updateProject(selectedProjectIndex, { location: e.target.value })}
                                className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                              />
                            </label>
                          </div>
                          <label className="space-y-2 text-sm">
                            <span className="font-medium text-slate-300">Duration</span>
                            <input
                              value={selectedProject.duration || ""}
                              onChange={(e) => updateProject(selectedProjectIndex, { duration: e.target.value })}
                              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                            />
                          </label>
                          <label className="space-y-2 text-sm">
                            <span className="font-medium text-slate-300">Scope</span>
                            <textarea
                              rows={3}
                              value={selectedProject.scope || ""}
                              onChange={(e) => updateProject(selectedProjectIndex, { scope: e.target.value })}
                              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                            />
                          </label>
                          <label className="space-y-2 text-sm">
                            <span className="font-medium text-slate-300">Objectives (one per line)</span>
                            <textarea
                              rows={4}
                              value={projectObjectives}
                              onChange={(e) =>
                                updateProject(selectedProjectIndex, {
                                  objectives: e.target.value.split("\n"),
                                })
                              }
                              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-3 text-slate-100"
                            />
                          </label>
                        </div>
                      </>
                    ) : (
                      <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900 p-8 text-center text-slate-400">
                        No project selected. Add a project or choose one from the list.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
                <h2 className="text-xl font-semibold">Admin status</h2>
                <p className="mt-3 text-sm text-slate-400">{status}</p>
                <p className="mt-2 text-sm text-slate-400">{projectStatus}</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
                <h2 className="text-xl font-semibold">Saved content preview</h2>
                <pre className="mt-4 max-h-96 overflow-auto rounded-3xl bg-slate-900 p-4 text-sm text-slate-300">
                  {JSON.stringify(content, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
