import { useEffect, useRef, useState } from 'react'
import { Menu, Plus, X } from 'lucide-react'
import Logo from './Logo'
import type { NavItem } from '../data/portfolio'

interface NavbarProps {
  name: string
  items: NavItem[]
}

function sectionId(target: string) {
  return target.replace('#', '')
}

export default function Navbar({ name, items }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 24)

      let current = items[0]?.target ?? '#home'
      for (const item of items) {
        const el = document.getElementById(sectionId(item.target))
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY - 140
        if (window.scrollY >= top) current = item.target
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      if (atBottom) current = items[items.length - 1]?.target ?? current
      setActive(current)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [items])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth > 940) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="nav-inner">
        <a className="brand" href="#home" aria-label={`${name} — home`}>
          <Logo className="brand-mark" />
          <span>{name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {items.map((item) => (
            <a
              key={item.target}
              href={item.target}
              className={`nav-link${
                active === item.target ? ' is-active' : ''
              }`}
              aria-current={active === item.target ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="nav-connect" href="#contact">
          Connect
          <Plus size={14} strokeWidth={1.8} aria-hidden="true" />
        </a>

        <button
          ref={toggle}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X size={20} strokeWidth={1.6} aria-hidden="true" />
          ) : (
            <Menu size={20} strokeWidth={1.6} aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div className="nav-drawer" id="mobile-nav">
          <nav aria-label="Mobile">
            {items.map((item) => (
              <a
                key={item.target}
                href={item.target}
                className={`nav-drawer-link${
                  active === item.target ? ' is-active' : ''
                }`}
                aria-current={active === item.target ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            className="nav-connect nav-drawer-connect"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Connect
            <Plus size={14} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  )
}
