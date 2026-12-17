import { Github, Languages, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              Contact
            </h2>
          </div>

          <div className="reveal-card md:col-span-9">
            <dl className="grid gap-6 sm:grid-cols-2">
              <div className="border-b border-zinc-800/60 pb-4">
                <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
                  <Mail className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  Email
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-zinc-100">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="transition hover:text-blue-400"
                  >
                    {PROFILE.email}
                  </a>
                </dd>
              </div>

              <div className="border-b border-zinc-800/60 pb-4">
                <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
                  <Phone className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  Phone
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-zinc-100">
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="transition hover:text-blue-400"
                  >
                    {PROFILE.phone}
                  </a>
                </dd>
              </div>

              <div className="border-b border-zinc-800/60 pb-4">
                <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
                  <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  Location
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-zinc-100">
                  {PROFILE.location}
                </dd>
              </div>

              <div className="border-b border-zinc-800/60 pb-4">
                <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
                  <Languages className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  Languages
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-zinc-100">
                  {PROFILE.languages.join(', ')}
                </dd>
              </div>

              <div className="sm:col-span-2">
                <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
                  <Github className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  GitHub
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-zinc-100">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-blue-400"
                  >
                    github.com/89karthikeya
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/70 py-8 text-xs text-zinc-500">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-5 sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} {PROFILE.name}</p>
        <p>{PROFILE.role}</p>
      </div>
    </footer>
  );
}
