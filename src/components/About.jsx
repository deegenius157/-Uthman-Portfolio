import { profile } from '../data/profile'

export function About() {
  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-teal-700">
              Background
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              About Me
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {profile.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500">
                How I Approach Work
              </p>

              <ul className="mt-5 space-y-5">
                {profile.about.principles.map((principle, idx) => (
                  <li key={principle.title} className="flex gap-3.5">
                    <span className="font-mono text-xs font-medium text-teal-700 pt-0.5">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        {principle.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {principle.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {profile.about.industrialTraining?.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500">
                  Surveying Industrial Training
                </p>

                <ul className="mt-5 divide-y divide-slate-200/80">
                  {profile.about.industrialTraining.map((item) => (
                    <li
                      key={`${item.company}-${item.project}`}
                      className="py-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm font-semibold text-slate-900">
                          {item.company}
                        </h3>
                        <span className="rounded-full border border-teal-200/80 bg-teal-50/80 px-2 py-0.5 text-[11px] font-medium text-teal-800">
                          {item.role}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-xs text-slate-500">
                        {item.project}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {item.focus}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
