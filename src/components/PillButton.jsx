import { useRef } from 'react'
import { gsap, MOTION, useGSAP } from '../lib/gsap.js'

export default function PillButton({ label, href, described, external = false }) {
  const area = useRef(null)

  useGSAP(
    () => {
      // With a mouse, the button leans toward the pointer and the arrow moves out.
      gsap.matchMedia().add(`${MOTION} and (hover: hover) and (pointer: fine)`, () => {
        const el = area.current
        const settings = { duration: 0.5, ease: 'power3.out' }
        const x = gsap.quickTo('.pill', 'x', settings)
        const y = gsap.quickTo('.pill', 'y', settings)
        const move = (event) => {
          const box = el.getBoundingClientRect()
          x((event.clientX - box.left - box.width / 2) * 0.25)
          y((event.clientY - box.top - box.height / 2) * 0.25)
        }
        const arrow = (to) => gsap.to('.pill svg', { x: to, y: -to, duration: 0.35, ease: 'power2.out' })
        const enter = () => arrow(4)
        const leave = () => {
          x(0)
          y(0)
          arrow(0)
        }
        el.addEventListener('pointerenter', enter)
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', leave)
        return () => {
          el.removeEventListener('pointerenter', enter)
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerleave', leave)
        }
      })
    },
    { scope: area },
  )

  return (
    <span ref={area} className="pill-area">
      <a
        className="pill"
        href={href}
        aria-label={`${label}: ${described}`}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      >
        <span>{label}</span>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
          <path d="M3.5 12.5L12.5 3.5M6 3.5H12.5V10" />
        </svg>
      </a>
    </span>
  )
}
