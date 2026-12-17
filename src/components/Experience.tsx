import { EXPERIENCES } from '../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 border-b border-zinc-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              Experience
            </h2>
          </div>

          <div className="space-y-10 md:col-span-9">
            {EXPERIENCES.map((exp) => (
              <article key={`${exp.company}-${exp.period}`} className="reveal-card">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-lg font-semibold text-zinc-100">{exp.role}</h3>
                  <span className="font-mono text-xs text-zinc-400">{exp.period}</span>
                </div>
                <p className="mt-1 text-sm text-blue-400">
                  {exp.company} <span className="text-zinc-500">· {exp.location}</span>
                </p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-300">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
