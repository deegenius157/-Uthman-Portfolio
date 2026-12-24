import { useEffect } from 'react'
import { X, ArrowUpRight, Github, CheckCircle2 } from 'lucide-react'

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  const hasLiveLink = Boolean(project.links?.live)
  const hasRepoLink = Boolean(project.links?.repo)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-slate-100 bg-white/95 px-6 py-5 backdrop-blur-xs">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono font-medium text-teal-700">
                {project.index}
              </span>
              <span className="text-slate-300">/</span>
              <span className="font-medium text-slate-500">
                {project.category}
              </span>
              <span className="rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 font-medium text-teal-800">
                {project.status}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 text-xl font-bold tracking-tight text-slate-900"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-slate-600">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            aria-label="Close project details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 px-6 py-6">
          <div>
            <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500">
              Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
              {project.summary}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500">
              Key Highlights
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.trainingNote && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
              {project.trainingNote}
            </div>
          )}

          <div>
            <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500">
              Tools &amp; Focus Areas
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {(hasLiveLink || hasRepoLink) && (
            <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-5">
              {hasLiveLink && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-700"
                >
                  <span>Visit Live</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {hasRepoLink && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                  <Github className="h-4 w-4" />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
