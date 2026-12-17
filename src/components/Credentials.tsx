import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';

export function Credentials() {
  return (
    <section id="education" className="scroll-mt-20 border-b border-zinc-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              Education &amp; Certifications
            </h2>
          </div>

          <div className="space-y-12 md:col-span-9">
            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Education
              </h3>
              {EDUCATION.map((edu) => (
                <div
                  key={`${edu.level}-${edu.year}`}
                  className="reveal-card flex flex-col justify-between gap-1 border-b border-zinc-800/60 pb-4 last:border-b-0 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="text-sm font-medium text-zinc-100">{edu.institution}</p>
                    <p className="text-sm text-zinc-400">
                      {edu.degree ? `${edu.degree}` : edu.level}
                    </p>
                  </div>
                  <div className="font-mono text-xs text-zinc-400">
                    {edu.year} · <span className="text-zinc-200">{edu.score}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Certifications
              </h3>
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="reveal-card flex flex-col justify-between gap-1 border-b border-zinc-800/60 pb-4 last:border-b-0 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="text-sm font-medium text-zinc-100">{cert.title}</p>
                    <p className="text-sm text-zinc-400">{cert.issuer}</p>
                  </div>
                  <span className="font-mono text-xs text-zinc-400">{cert.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
