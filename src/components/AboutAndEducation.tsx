import { EDUCATION, PROFILE } from '../data/portfolioData';

export function AboutAndEducation() {
  const undergrad = EDUCATION[0];

  return (
    <section id="about" className="scroll-mt-20 border-b border-zinc-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              About
            </h2>
          </div>

          <div className="reveal-card space-y-6 md:col-span-9">
            <p className="text-base leading-relaxed text-zinc-200 sm:text-lg">
              {PROFILE.about}
            </p>

            <div className="border-t border-zinc-800/80 pt-5">
              <p className="text-sm font-medium text-zinc-100">{undergrad.degree}</p>
              <p className="mt-1 text-sm text-zinc-400">
                {undergrad.institution} &middot; {undergrad.year} &middot; {undergrad.score}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
