import { Compass, Code2, ShieldCheck } from 'lucide-react'
import { profile } from '../data/profile'

const iconMap = {
  surveying: Compass,
  web: Code2,
  qa: ShieldCheck,
}

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-teal-700">
            Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Skills &amp; Tools
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            A practical toolkit bridging field surveying, modern frontend development, and thorough manual quality assurance.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {profile.skillGroups.map((group) => {
            const Icon = iconMap[group.id] || Compass
            return (
              <div
                key={group.id}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-teal-200/80 bg-teal-50 text-teal-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-slate-900">
                    {group.title}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {group.subtitle}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
