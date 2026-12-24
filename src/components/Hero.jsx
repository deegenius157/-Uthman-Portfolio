import { ArrowDownRight, Mail } from 'lucide-react'
import { profile } from '../data/profile'

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-slate-50"
    >
      {/* Subtle surveying grid backdrop */}
      <div
        className="hero-grid hero-grid-mask pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 shadow-xs">
              <span
                className="h-1.5 w-1.5 rounded-full bg-teal-600"
                aria-hidden="true"
              />
              <span>{profile.eyebrow}</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.12]">
              {profile.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {profile.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-teal-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-xs transition-colors hover:border-slate-400 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4 text-slate-500" />
                <span>Contact</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white/95 p-6 shadow-xs backdrop-blur-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500">
                  Core Practice
                </span>
                <span className="font-mono text-xs text-teal-700">
                  01 — 03
                </span>
              </div>

              <ul className="divide-y divide-slate-100">
                {profile.disciplines.map((item) => (
                  <li key={item.index} className="flex gap-4 py-4 last:pb-1">
                    <span className="font-mono text-xs font-medium text-teal-700 pt-0.5">
                      {item.index}
                    </span>
                    <div>
                      <h2 className="text-sm font-semibold text-slate-900">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center gap-2 rounded-lg bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 border border-slate-100">
                <span
                  className="h-2 w-2 rounded-full bg-teal-600/80"
                  aria-hidden="true"
                />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
