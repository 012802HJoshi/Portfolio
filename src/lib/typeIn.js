import { gsap } from './gsap.js'

// Types the text of some SVG lines, one character after another. Colored words inside
// a line keep their color, which is why this works on the text nodes themselves.
export function typeIn(lines, caret) {
  const parts = []
  let total = 0
  lines.forEach((line) => {
    const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const node = walker.currentNode
      parts.push({ node, text: node.data, from: total })
      total += node.data.length
    }
  })
  if (!total) return null

  const show = (count) =>
    parts.forEach(({ node, text, from }) => {
      const next = text.slice(0, Math.max(0, count - from))
      if (node.data !== next) node.data = next
    })
  const state = { count: 0 }
  show(0)
  if (caret) gsap.set(caret, { autoAlpha: 0 })

  return {
    tween: gsap.to(state, {
      count: total,
      duration: Math.min(3.2, total / 70),
      ease: 'none',
      onUpdate: () => show(Math.round(state.count)),
      onComplete: () => {
        if (caret) gsap.to(caret, { autoAlpha: 1, duration: 0.01, repeat: 7, yoyo: true, repeatDelay: 0.45, onComplete: () => gsap.set(caret, { autoAlpha: 1 }) })
      },
    }),
    restore: () => show(total),
  }
}
