import { Github, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Hero() {
  return (
    <section id="top" className="border-b border-zinc-800/70 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-col-reverse items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="hero-stagger flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-blue-400 sm:text-base">
              <span>Python Developer</span>
              <span className="text-zinc-600" aria-hidden="true">·</span>
              <span>SQL</span>
              <span className="text-zinc-600" aria-hidden="true">·</span>
              <span>AI Development</span>
            </p>

            <h1 className="hero-stagger mt-3 text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
              {PROFILE.name}
            </h1>

            <p className="hero-stagger mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {PROFILE.intro}
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="rounded-md border border-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
              >
                Contact Me
              </a>
            </div>

            <div className="hero-stagger mt-7 flex flex-col gap-2.5 text-sm text-zinc-400 sm:flex-row sm:items-center sm:gap-5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-zinc-100"
              >
                <Github className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>github.com/89karthikeya</span>
              </a>
              <span className="hidden text-zinc-700 sm:inline" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </div>

          <div className="hero-stagger shrink-0">
            <div className="h-52 w-44 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-lg sm:h-64 sm:w-52">
              <img
                src="/karthikeya.jpg"
                alt="Karthikeya — Python Developer"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
