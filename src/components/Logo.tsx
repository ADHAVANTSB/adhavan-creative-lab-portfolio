interface LogoProps {
  className?: string
}

export default function Logo({ className }: LogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M16 2.8 29.4 27H2.6L16 2.8Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="rgba(139, 156, 255, 0.08)"
      />
      <path
        d="M16 2.8V27M2.6 27l13.4-11L29.4 27"
        stroke="currentColor"
        strokeWidth="0.9"
        opacity="0.62"
      />
      <circle cx="16" cy="16" r="1.45" fill="currentColor" />
    </svg>
  )
}
