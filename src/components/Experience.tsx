import { Download, MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { portfolio } from '../data/portfolio'

export default function Experience() {
  const { experienceSection, experience, profile } = portfolio

  return (
    <section className="section section-experience" id="experience">
      <div className="section-inner">
        <SectionHeading
          eyebrow={experienceSection.eyebrow}
          title={experienceSection.title}
          lede={experienceSection.lede}
        />

        <div className="experience-grid">
          <ol className="timeline">
            {experience.map((item) => (
              <li className="timeline-item" key={`${item.role}-${item.period}`} data-reveal>
                <p className="timeline-period">{item.period}</p>
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-company">{item.company}</p>
                <p className="timeline-desc">{item.description}</p>
              </li>
            ))}
          </ol>

          <aside className="experience-aside glass-panel" data-reveal>
            <p className="panel-label">Currently</p>
            <p className="aside-title">{profile.availability}</p>
            <p className="aside-location">
              <MapPin size={14} strokeWidth={1.6} aria-hidden="true" />
              {profile.location}
            </p>
            <a
              className="btn btn-ghost aside-resume"
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View résumé PDF (opens in a new tab)"
            >
              View résumé
              <Download size={15} strokeWidth={1.7} aria-hidden="true" />
            </a>
            <p className="aside-note">
              The résumé file is a placeholder. Replace it with the real PDF
              before publishing.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
