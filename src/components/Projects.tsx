import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import ProjectModal from './ProjectModal'
import { portfolio, type Project } from '../data/portfolio'

interface SelectedProject {
  project: Project
  index: number
}

export default function Projects() {
  const [selected, setSelected] = useState<SelectedProject | null>(null)
  const { projectsSection, projects, profile } = portfolio

  return (
    <section className="section section-projects" id="projects">
      <div className="section-inner">
        <SectionHeading
          eyebrow={projectsSection.eyebrow}
          title={projectsSection.title}
          lede={projectsSection.lede}
        />

        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title} data-reveal>
              <div className="project-top">
                <span className="project-status">{project.status}</span>
                <span className="project-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <h3>{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <ul className="tag-row" aria-label={`${project.title} stack`}>
                {project.tags.map((tag) => (
                  <li className="chip" key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="project-open"
                aria-label={`View ${project.title} case study`}
                onClick={() => setSelected({ project, index })}
              >
                View case study
                <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selected?.project ?? null}
        index={selected?.index ?? 0}
        email={profile.email}
        onClose={() => setSelected(null)}
      />
    </section>
  )
}
