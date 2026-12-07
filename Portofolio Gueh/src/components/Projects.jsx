import { ExternalLink, FolderOpen, Github } from "lucide-react";
import Section from "./Section.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Proyek"
      subtitle="Beberapa proyek dan karya yang sedang dan telah dikerjakan."
    >
      {projects.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-700 bg-surface/50 py-16 text-center">
          <span className="mb-4 rounded-2xl bg-blue-500/10 p-4 text-blue-400">
            <FolderOpen size={32} />
          </span>
          <p className="font-medium text-slate-300">Proyek segera hadir</p>
          <p className="mt-1 text-sm text-slate-500">
            Daftar proyek sedang disiapkan.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-surface transition-all hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10"
            >
              {p.image && (
                <div className="aspect-video overflow-hidden bg-base">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-semibold text-white">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-400">
                  {p.description}
                </p>
                {p.tech?.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-md bg-blue-500/10 px-2 py-1 text-xs text-blue-300"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-5 flex gap-4 text-sm">
                  {p.repoUrl && (
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-300 hover:text-blue-400"
                    >
                      <Github size={16} /> Repo
                    </a>
                  )}
                  {p.demoUrl && (
                    <a
                      href={p.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-300 hover:text-blue-400"
                    >
                      <ExternalLink size={16} /> Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </Section>
  );
}
