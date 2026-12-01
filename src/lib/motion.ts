export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * The WebGL scene is desktop-only. Phones, reduced-motion users and
 * low-core devices get the lightweight SVG poster instead.
 */
export function detectOrbMode(): 'scene' | 'poster' {
  if (typeof window === 'undefined') return 'poster'
  if (prefersReducedMotion()) return 'poster'
  if (window.innerWidth < 860) return 'poster'
  if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    return 'poster'
  }

  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')
    if (!gl) return 'poster'
    // Release the probe context so it cannot count against browser limits.
    const context = gl as WebGLRenderingContext
    context.getExtension('WEBGL_lose_context')?.loseContext()
    return 'scene'
  } catch {
    return 'poster'
  }
}
