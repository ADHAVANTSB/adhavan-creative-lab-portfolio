/**
 * Lightweight SVG stand-in for the WebGL scene. Used on phones, for
 * reduced-motion visitors and whenever WebGL is unavailable.
 */
export default function OrbPoster() {
  return (
    <div className="orb-poster" aria-hidden="true">
      <svg viewBox="0 0 480 480" role="presentation" focusable="false">
        <defs>
          <radialGradient id="poster-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7c6cff" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#4f46e5" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#312e81" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="poster-sphere" cx="36%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#f5f3ff" />
            <stop offset="14%" stopColor="#d8ccff" />
            <stop offset="36%" stopColor="#8b5cf6" />
            <stop offset="62%" stopColor="#4338ca" />
            <stop offset="86%" stopColor="#171b52" />
            <stop offset="100%" stopColor="#080c26" />
          </radialGradient>
          <radialGradient id="poster-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="35%" stopColor="#c4b5fd" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="poster-edge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e0e7ff" />
            <stop offset="48%" stopColor="#8b9cff" />
            <stop offset="100%" stopColor="#67e8f9" />
          </linearGradient>
          <linearGradient id="poster-beam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="poster-platform" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.35" />
            <stop offset="55%" stopColor="#6366f1" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#4338ca" stopOpacity="0" />
          </radialGradient>
          <filter id="poster-blur" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id="poster-soft" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <clipPath id="poster-clip">
            <circle cx="240" cy="222" r="82" />
          </clipPath>
        </defs>

        <ellipse
          cx="240"
          cy="232"
          rx="216"
          ry="208"
          fill="url(#poster-halo)"
          opacity="0.85"
        />

        <path
          d="M188 344h104l24-104H164l24 104Z"
          fill="url(#poster-beam)"
          opacity="0.6"
        />

        <g fill="none" stroke="url(#poster-edge)">
          <ellipse
            cx="240"
            cy="222"
            rx="202"
            ry="58"
            transform="rotate(-15 240 222)"
            strokeWidth="1.1"
            opacity="0.5"
          />
          <ellipse
            cx="240"
            cy="222"
            rx="178"
            ry="44"
            transform="rotate(24 240 222)"
            strokeWidth="0.8"
            opacity="0.28"
          />
          <ellipse
            cx="240"
            cy="222"
            rx="148"
            ry="130"
            transform="rotate(64 240 222)"
            strokeWidth="0.6"
            opacity="0.14"
          />
        </g>

        <g
          fill="rgba(99, 102, 241, 0.035)"
          stroke="url(#poster-edge)"
          strokeWidth="1.1"
          strokeLinejoin="round"
        >
          <path d="M240 54 388 144 356 306 240 400 124 306 92 144Z" />
          <path
            d="M240 54 240 222 92 144M388 144 240 222 356 306M124 306 240 222 240 400"
            fill="none"
            opacity="0.55"
          />
          <path
            d="M92 144 356 306M388 144 124 306"
            fill="none"
            opacity="0.16"
          />
          <path
            d="M240 54 124 306M240 54 356 306M92 144 240 400M388 144 240 400"
            fill="none"
            opacity="0.12"
          />
        </g>

        <circle
          cx="240"
          cy="222"
          r="98"
          fill="#4338ca"
          opacity="0.16"
          filter="url(#poster-blur)"
        />
        <circle cx="240" cy="222" r="82" fill="url(#poster-sphere)" />
        <g clipPath="url(#poster-clip)">
          <ellipse
            cx="216"
            cy="190"
            rx="44"
            ry="30"
            fill="url(#poster-core)"
          />
          <path
            d="M166 214c26-54 78 22 116-30M170 250c34 34 86-12 128 12M190 166c-22 34-8 82 26 108M252 154c-6 44 38 62 46 112"
            fill="none"
            stroke="#c4f4ff"
            strokeWidth="1"
            opacity="0.42"
          />
          <path
            d="M172 236c30 16 66-12 98 4M188 272c34-14 66 8 98-10"
            fill="none"
            stroke="#a5b4fc"
            strokeWidth="0.8"
            opacity="0.35"
          />
          <ellipse
            cx="240"
            cy="222"
            rx="82"
            ry="82"
            fill="none"
            stroke="#a5b4fc"
            strokeWidth="1.2"
            opacity="0.5"
          />
        </g>

        <circle cx="206" cy="190" r="3" fill="#f5f3ff" opacity="0.9" />
        <circle cx="284" cy="250" r="2.2" fill="#e0f7ff" opacity="0.8" />
        <circle cx="262" cy="166" r="1.8" fill="#dbeafe" opacity="0.7" />

        <g fill="none" stroke="url(#poster-edge)">
          <ellipse
            cx="240"
            cy="222"
            rx="202"
            ry="58"
            transform="rotate(-15 240 222)"
            strokeWidth="0.8"
            opacity="0.22"
          />
        </g>
        <circle cx="67" cy="278" r="2.6" fill="#c7f5ff" opacity="0.8" />
        <circle cx="414" cy="158" r="2" fill="#dbeafe" opacity="0.65" />

        <g>
          <ellipse
            cx="240"
            cy="356"
            rx="146"
            ry="30"
            fill="url(#poster-platform)"
            filter="url(#poster-blur)"
          />
          <ellipse
            cx="240"
            cy="352"
            rx="126"
            ry="25"
            fill="#070d22"
            stroke="#5b6cff"
            strokeWidth="1"
            opacity="0.85"
          />
          <ellipse
            cx="240"
            cy="349"
            rx="100"
            ry="17"
            fill="#0a1330"
            stroke="#7dd3fc"
            strokeWidth="0.8"
            opacity="0.55"
          />
          <ellipse
            cx="240"
            cy="347"
            rx="68"
            ry="10"
            fill="#0b1738"
            stroke="#a5b4fc"
            strokeWidth="0.6"
            opacity="0.35"
          />
          <ellipse
            cx="240"
            cy="366"
            rx="84"
            ry="12"
            fill="#4338ca"
            opacity="0.14"
            filter="url(#poster-soft)"
          />
        </g>

        <g fill="#dbeafe">
          <circle cx="86" cy="110" r="1.2" opacity="0.55" />
          <circle cx="132" cy="72" r="0.9" opacity="0.35" />
          <circle cx="344" cy="88" r="1.1" opacity="0.45" />
          <circle cx="404" cy="132" r="0.8" opacity="0.3" />
          <circle cx="422" cy="238" r="1.3" opacity="0.5" />
          <circle cx="58" cy="190" r="0.9" opacity="0.4" />
          <circle cx="108" cy="316" r="1" opacity="0.3" />
          <circle cx="374" cy="322" r="0.8" opacity="0.3" />
          <circle cx="330" cy="44" r="0.8" opacity="0.35" />
          <circle cx="156" cy="40" r="0.7" opacity="0.3" />
        </g>
      </svg>
    </div>
  )
}
