import { MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { portfolio } from '../data/portfolio'

export default function About() {
  const { about, profile, skills } = portfolio

  return (
    <section className="section section-about" id="about">
      <div className="section-inner">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} />

        <div className="about-grid">
          <div className="about-copy" data-reveal>
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={index === 0 ? 'about-lead' : 'about-paragraph'}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="about-panel glass-panel" data-reveal>
            <p className="panel-label">Focus areas</p>
            <ol className="focus-list">
              {about.focusAreas.map((area, index) => (
                <li key={area.title}>
                  <span className="focus-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <strong>{area.title}</strong>
                    <small>{area.description}</small>
                  </span>
                </li>
              ))}
            </ol>

            <div className="about-meta">
              <span>
                <MapPin size={14} strokeWidth={1.6} aria-hidden="true" />
                {profile.location}
              </span>
              <span>
                <i className="status-dot" aria-hidden="true" />
                {profile.availability}
              </span>
            </div>

            <p className="panel-label panel-label-spaced">Toolkit</p>
            <ul className="tag-row" aria-label="Technologies">
              {skills.map((skill) => (
                <li className="chip" key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
