import { SKILL_CATEGORIES } from '../data/portfolioData';

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-b border-zinc-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              Skills
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:col-span-9">
            {SKILL_CATEGORIES.map((category) => (
              <div key={category.title} className="reveal-card">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-100">
                  {category.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
