import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  FileText,
  type LucideIcon,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import { portfolio, type SocialIcon } from '../data/portfolio'

const icons: Record<SocialIcon, LucideIcon> = {
  github: Code2,
  linkedin: BriefcaseBusiness,
}

function hostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export default function Contact() {
  const { contact, profile } = portfolio

  return (
    <section className="section section-contact" id="contact">
      <div className="section-inner">
        <SectionHeading eyebrow={contact.eyebrow} title={contact.title} />

        <div className="contact-panel glass-panel" data-reveal>
          <div className="contact-main">
            <p className="contact-blurb">{contact.blurb}</p>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
              <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" />
            </a>
            <p className="contact-note">{contact.note}</p>
          </div>

          <div className="contact-links">
            {profile.socials.map((social) => {
              const Icon = icons[social.icon]
              return (
                <a
                  key={social.label}
                  className="contact-link"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label}: ${hostname(
                    social.url,
                  )} (opens in a new tab)`}
                >
                  <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    <small>{social.label}</small>
                    <strong>{hostname(social.url)}</strong>
                  </span>
                  <ArrowUpRight
                    className="contact-link-arrow"
                    size={15}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </a>
              )
            })}

            {profile.resumeUrl && (
              <a
                className="contact-link"
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download résumé PDF (opens in a new tab)"
              >
                <FileText size={17} strokeWidth={1.5} aria-hidden="true" />
                <span>
                  <small>Résumé</small>
                  <strong>Download PDF</strong>
                </span>
                <ArrowUpRight
                  className="contact-link-arrow"
                  size={15}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
