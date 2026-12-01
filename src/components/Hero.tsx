import {
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import FeatureCards from './FeatureCards'
import OrbBoundary from './OrbBoundary'
import OrbPoster from './OrbPoster'
import { detectOrbMode, prefersReducedMotion } from '../lib/motion'
import { portfolio } from '../data/portfolio'

const OrbScene = lazy(() => import('./OrbScene'))

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const art = useRef<HTMLDivElement>(null)
  const [orbMode, setOrbMode] = useState<'scene' | 'poster'>('poster')
  const [artVisible, setArtVisible] = useState(true)
  const [tabVisible, setTabVisible] = useState(true)

  useEffect(() => {
    const update = () => setOrbMode(detectOrbMode())
    update()

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    window.addEventListener('resize', update)
    motionQuery.addEventListener('change', update)
    return () => {
      window.removeEventListener('resize', update)
      motionQuery.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    const el = art.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setArtVisible(entry.isIntersecting),
      { threshold: 0.02 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
      })

      timeline
        .from('.hero-eyebrow', { opacity: 0, y: 14, duration: 0.7 })
        .from('.hero-name', { opacity: 0, y: 26, duration: 1 }, '-=0.45')
        .from('.hero-headline', { opacity: 0, y: 16, duration: 0.8 }, '-=0.68')
        .from('.hero-actions', { opacity: 0, y: 12, duration: 0.7 }, '-=0.58')
        .from(
          '.hero-art',
          { opacity: 0, scale: 0.96, duration: 1.3, ease: 'power2.out' },
          '-=1.05',
        )
        .from(
          '.feature-card',
          { opacity: 0, y: 18, duration: 0.65, stagger: 0.07 },
          '-=0.85',
        )
    }, root)

    return () => context.revert()
  }, [])

  const sceneActive = artVisible && tabVisible

  return (
    <section className="hero" id="home" ref={root}>
      <img
        className="hero-bg"
        src={`${import.meta.env.BASE_URL}images/mountain-lake-bg-1200.jpg`}
        srcSet={`${import.meta.env.BASE_URL}images/mountain-lake-bg-1200.jpg 1200w, ${import.meta.env.BASE_URL}images/mountain-lake-bg.jpg 2400w`}
        sizes="100vw"
        width={2400}
        height={1500}
        alt=""
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">{portfolio.profile.role}</p>
          <h1 className="hero-name">{portfolio.profile.name}</h1>
          <p className="hero-headline">{portfolio.profile.headline}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#ai-lab">
              Enter AI Lab
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href="#about">
              About Me
            </a>
          </div>
        </div>

        <div className="hero-art" ref={art} aria-hidden="true">
          {orbMode === 'scene' ? (
            <OrbBoundary fallback={<OrbPoster />}>
              <Suspense fallback={<OrbPoster />}>
                <OrbScene active={sceneActive} />
              </Suspense>
            </OrbBoundary>
          ) : (
            <OrbPoster />
          )}
        </div>
      </div>

      <FeatureCards cards={portfolio.featureCards} />
    </section>
  )
}
