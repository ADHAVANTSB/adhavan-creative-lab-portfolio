interface SectionHeadingProps {
  eyebrow: string
  title: string
  lede?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  lede,
}: SectionHeadingProps) {
  return (
    <header className="section-heading" data-reveal>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {lede && <p className="section-lede">{lede}</p>}
    </header>
  )
}
