import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import type { Project } from '../data/portfolio'

interface ProjectModalProps {
  project: Project | null
  index: number
  email: string
  onClose: () => void
}

export default function ProjectModal({
  project,
  index,
  email,
  onClose,
}: ProjectModalProps) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (project && !el.open) {
      el.showModal()
    } else if (!project && el.open) {
      el.close()
    }
  }, [project])

  const mailto = project
    ? `mailto:${email}?subject=${encodeURIComponent(
        `Project enquiry: ${project.title}`,
      )}`
    : ''

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      aria-describedby={project ? 'project-dialog-overview' : undefined}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {project && (
        <div className="dialog-inner">
          <div className="dialog-top">
            <span className="project-status">{project.status}</span>
            <button
              type="button"
              className="dialog-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <X size={18} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          <p className="dialog-eyebrow">
            Case study / {String(index + 1).padStart(2, '0')}
          </p>
          <h2 id="project-dialog-title">{project.title}</h2>
          <p className="dialog-overview" id="project-dialog-overview">
            {project.overview}
          </p>

          <dl className="dialog-meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>
                <ul className="tag-row">
                  {project.tags.map((tag) => (
                    <li className="chip" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          <div className="dialog-section">
            <h3>Architecture</h3>
            <ol className="architecture-list">
              {project.architecture.map((layer) => (
                <li key={layer}>{layer}</li>
              ))}
            </ol>
          </div>

          <div className="dialog-actions">
            <a className="btn btn-primary" href={mailto}>
              Discuss this project
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
            {project.url && project.url !== '#' && (
              <a
                className="btn btn-ghost"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} project in a new tab`}
              >
                Open project
              </a>
            )}
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Back to projects
            </button>
          </div>

          <p className="dialog-note">
            Sample case study — replace with verified project details before
            publishing.
          </p>
        </div>
      )}
    </dialog>
  )
}
