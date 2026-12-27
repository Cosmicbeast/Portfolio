import gsap from 'gsap'

// Page position from layout offsets, which ignore any transform currently applied
const pageRect = (el: HTMLElement) => {
  let x = 0
  let y = 0
  let node: HTMLElement | null = el
  while (node) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return { x, y, width: el.offsetWidth, height: el.offsetHeight }
}

/**
 * Carries one card from its own place to a matching card further down the page.
 * The destination stays in the layout, hidden, to hold the landing spot.
 * Call inside a gsap.context() so everything is reverted on unmount.
 */
export function useCardDock() {
  const initCardDock = (traveller: HTMLElement, destination: HTMLElement) => {
    // Compare the artwork boxes, since the badge above them does not scale with the card
    const from = traveller.querySelector<HTMLElement>('.card-tilt-container')
    const to = destination.querySelector<HTMLElement>('.card-tilt-container')
    if (!from || !to) return

    const measure = () => {
      const start = pageRect(from)
      const end = pageRect(to)
      const origin = pageRect(traveller)
      const scale = end.width / start.width
      return {
        scale,
        x: end.x - origin.x - (start.x - origin.x) * scale,
        y: end.y - origin.y - (start.y - origin.y) * scale
      }
    }

    gsap.set(destination, { visibility: 'hidden' })
    gsap.set(traveller, { transformOrigin: '0 0', willChange: 'transform' })

    const timeline = gsap.timeline({
      defaults: { duration: 1 },
      scrollTrigger: {
        start: 0,
        endTrigger: to,
        end: 'center center',
        scrub: true,
        invalidateOnRefresh: true
      }
    })
    // y stays linear so the card holds its place on screen while the page moves beneath it
    timeline.to(traveller, { y: () => measure().y, ease: 'none' }, 0)
    timeline.to(traveller, { x: () => measure().x, scale: () => measure().scale, ease: 'sine.inOut' }, 0)
  }

  return { initCardDock }
}
