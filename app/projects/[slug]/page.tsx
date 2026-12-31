import SiteImage from "../../components/SiteImage";
import Link from 'next/link';
import Header from '../../components/Header';
import { getProjectBySlug } from '@/lib/projects-json';

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <main className="bg-white text-slate-950">
        <Header />
        <div className="mx-auto max-w-4xl p-8">
          <h1 className="text-2xl font-bold">Project not found</h1>
          <p className="mt-4">We couldn't find the project you're looking for.</p>
          <Link href="/projects" className="mt-6 inline-block text-sky-600 hover:text-sky-700">
            ← Back to projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-white text-slate-950">
      <Header />
      <div className="mx-auto max-w-5xl p-6 md:p-8">
        {/* Navigation */}
        <div className="flex items-center gap-3 mb-8">
          <Link 
            href="/projects" 
            className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-4 py-2 text-sm font-medium text-sky-600 hover:bg-sky-100 transition"
          >
            ← Back to projects
          </Link>
        </div>

        {/* Header Section */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 mb-4">
            <span className="text-sm font-semibold text-sky-700">{project.category}</span>
            <span className="text-sky-300">•</span>
            <span className="text-sm text-sky-600">{project.year}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">{project.title}</h1>
          <p className="text-lg text-slate-600">{project.shortDescription}</p>
        </div>

        {/* Key Information Grid */}
        {(project.client || project.location || project.duration) && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-12 p-6 bg-slate-50 rounded-lg border border-slate-200">
            {project.client && (
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">Client</p>
                <p className="text-slate-900 font-semibold mt-1 break-words">{project.client}</p>
              </div>
            )}
            {project.location && (
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">Location</p>
                <p className="text-slate-900 font-semibold mt-1 break-words">{project.location}</p>
              </div>
            )}
            {project.duration && (
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">Duration</p>
                <p className="text-slate-900 font-semibold mt-1 break-words">{project.duration}</p>
              </div>
            )}
          </div>
        )}

        {/* Images Section - 2 Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="rounded-lg overflow-hidden shadow-md">
            <SiteImage sizes="(min-width: 768px) 480px, 100vw" 
              src={project.image} 
              alt={`${project.title} - Image 1`} 
              className="w-full h-80 object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          {project.secondImage && (
            <div className="rounded-lg overflow-hidden shadow-md">
              <SiteImage sizes="(min-width: 768px) 480px, 100vw" 
                src={project.secondImage} 
                alt={`${project.title} - Image 2`} 
                className="w-full h-80 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}
        </div>

        {/* Overview Section */}
        <section className="mb-12 pb-10 border-b border-slate-200">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Project Overview</h2>
          <p className="text-slate-700 leading-relaxed text-lg">{project.fullDescription}</p>
        </section>

        {/* Scope Section */}
        {project.scope && (
          <section className="mb-12 pb-10 border-b border-slate-200">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Scope of Work</h2>
            <p className="text-slate-700 leading-relaxed text-lg">{project.scope}</p>
          </section>
        )}

        {/* Objectives Section */}
        {project.objectives && project.objectives.length > 0 && (
          <section className="mb-12 pb-10 border-b border-slate-200">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Project Objectives</h2>
            <ul className="space-y-3">
              {project.objectives.map((objective, idx) => (
                <li key={idx} className="flex gap-4">
                  <span className="text-sky-600 font-bold text-xl flex-shrink-0 mt-1">→</span>
                  <span className="text-slate-700 text-lg leading-relaxed">{objective}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Back Button */}
        <div className="mt-12 pt-8">
          <Link 
            href="/projects" 
            className="inline-flex items-center gap-2 text-sky-600 hover:text-sky-700 font-semibold text-lg transition"
          >
            ← Back to all projects
          </Link>
        </div>
      </div>
    </main>
  );
}
