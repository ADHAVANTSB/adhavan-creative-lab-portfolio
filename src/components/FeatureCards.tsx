import {
  Cpu,
  Layers,
  Route,
  Send,
  User,
  type LucideIcon,
} from 'lucide-react'
import type { FeatureCard, FeatureIcon } from '../data/portfolio'

const icons: Record<FeatureIcon, LucideIcon> = {
  user: User,
  cpu: Cpu,
  layers: Layers,
  route: Route,
  send: Send,
}

interface FeatureCardsProps {
  cards: FeatureCard[]
}

export default function FeatureCards({ cards }: FeatureCardsProps) {
  return (
    <nav className="hero-cards" aria-label="Explore portfolio sections">
      {cards.map((card) => {
        const Icon = icons[card.icon]
        return (
          <a
            key={card.title}
            className="feature-card"
            href={card.target}
            data-hero="card"
          >
            <Icon
              className="feature-icon"
              size={21}
              strokeWidth={1.45}
              aria-hidden="true"
            />
            <span className="feature-title">{card.title}</span>
            <span className="feature-desc">{card.description}</span>
          </a>
        )
      })}
    </nav>
  )
}
