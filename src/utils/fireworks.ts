import confetti from 'canvas-confetti'

const COLORS = ['#f472b6', '#38bdf8', '#facc15', '#4ade80', '#c084fc']

export interface BurstOrigin {
  /** 0–1, fraction of the viewport width */
  x: number
  /** 0–1, fraction of the viewport height */
  y: number
}

/** Center of an element in canvas-confetti's 0–1 origin space. */
export function originFromElement(el: Element | null): BurstOrigin {
  if (!el) return { x: 0.5, y: 0.5 }
  const rect = el.getBoundingClientRect()
  return {
    x: (rect.left + rect.width / 2) / window.innerWidth,
    y: (rect.top + rect.height / 2) / window.innerHeight,
  }
}

/** One small, immediate pop — no loop, no full-screen barrage. */
export function fireBurst(origin: BurstOrigin = { x: 0.5, y: 0.5 }) {
  confetti({
    particleCount: 28,
    spread: 55,
    startVelocity: 26,
    scalar: 0.8,
    ticks: 120,
    origin,
    colors: COLORS,
  })
}
