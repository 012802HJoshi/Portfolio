import { useRef } from 'react'
import { Fire } from '../lib/fire.js'
import { gsap, MOTION, useGSAP } from '../lib/gsap.js'

export default function FireStrip({ thumb }) {
  const canvas = useRef(null)

  useGSAP(() => {
    if (!thumb) return
    const fire = new Fire(canvas.current, thumb, !matchMedia(MOTION).matches)

    gsap.matchMedia().add(MOTION, () => {
      // The flames climb from the bottom on load, and burn lower as the page scrolls away.
      const lower = gsap.to(fire, {
        level: 0.3,
        ease: 'none',
        scrollTrigger: { trigger: canvas.current, start: 0, end: 'bottom top', scrub: true },
      })

      // Only burn while the strip or its small copy in the footer is on screen.
      const seen = new Map()
      const watch = new IntersectionObserver((entries) => {
        entries.forEach((entry) => seen.set(entry.target, entry.isIntersecting))
        const strip = seen.get(canvas.current)
        const copy = seen.get(thumb)
        if (copy && !strip) fire.level = 1
        else if (strip) fire.level = 1 - 0.7 * lower.progress()
        if (strip || copy) fire.start()
        else fire.stop()
      })
      watch.observe(canvas.current)
      watch.observe(thumb)

      return () => {
        watch.disconnect()
        fire.stop()
        fire.level = 1
        fire.ignite()
      }
    })

    return () => fire.destroy()
  }, { dependencies: [thumb], revertOnUpdate: true })

  return (
    <canvas
      ref={canvas}
      className="fire"
      role="img"
      aria-label="Animated fire made of text characters, in the style of the PSX Doom fire effect"
    />
  )
}
