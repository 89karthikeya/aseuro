import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-b border-zinc-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              Projects
            </h2>
          </div>

          <div className="space-y-12 md:col-span-9">
            {PROJECTS.map((project, index) => (
              <article
                key={project.title}
                className="reveal-card rounded-xl border border-zinc-800/90 bg-[#111114] p-6 transition hover:border-zinc-700"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-zinc-500">
                      0{index + 1} / {project.subtitle}
                    </span>
                    <h3 className="mt-1 text-xl font-semibold text-zinc-100">{project.title}</h3>
                  </div>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-blue-400 transition hover:text-blue-300"
                    >
                      GitHub
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{project.description}</p>

                <ul className="mt-4 grid gap-1.5 text-sm text-zinc-300 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
