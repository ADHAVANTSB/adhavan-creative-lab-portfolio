import { ArrowUp } from 'lucide-react'
import Logo from './Logo'
import { portfolio } from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <a className="footer-brand" href="#home">
          <Logo className="footer-mark" />
          <span>{portfolio.profile.name}</span>
        </a>
        <p className="footer-copy">
          © {year} {portfolio.profile.name}. All rights reserved.
        </p>
        <a className="footer-top" href="#home">
          Back to top
          <ArrowUp size={13} strokeWidth={1.7} aria-hidden="true" />
        </a>
      </div>
      <p className="footer-note">{portfolio.disclaimer}</p>
    </footer>
  )
}
