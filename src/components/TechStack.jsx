import { useRef } from 'react'
import { stack } from '../data/site.js'
import { gsap, MOTION, useGSAP } from '../lib/gsap.js'
import Art from './Art.jsx'
import SectionHead from './SectionHead.jsx'

// The line's tip stays at this height of the screen while the page scrolls.
const TIP = '62%'

function withTools(text, color) {
  return text.split(/\[(.+?)\]/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="tool" style={{ '--tool': color }}>
        {part}
      </span>
    ) : (
      part
    ),
  )
}

export default function TechStack() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const steps = gsap.utils.toArray('.step', root.current)
        steps.forEach((step) => {
          // The blue line draws down with the scroll. Each step holds its own length of it.
          const line = step.querySelector('.rail-line')
          if (line) {
            gsap.from(line, {
              drawSVG: '0%',
              ease: 'none',
              scrollTrigger: { trigger: step, start: `top ${TIP}`, end: `bottom ${TIP}`, scrub: true },
            })
          }
          // When it reaches a step, the dot lights up and the tools fill in one by one.
          const tl = gsap.timeline({
            scrollTrigger: { trigger: step, start: `top ${TIP}`, toggleActions: 'play none none reverse' },
          })
          tl.from(step.querySelector('.dot'), { scale: 0.5, backgroundColor: '#C9CEDF', duration: 0.35, ease: 'back.out(3)' })
            .from(step.querySelectorAll('.tool'), { backgroundSize: '0% 100%', duration: 0.5, stagger: 0.09, ease: 'power2.out' }, 0.05)
          gsap.from(step.querySelector('.art'), {
            y: 40,
            autoAlpha: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: step.querySelector('.art'), start: 'top 90%' },
          })
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="stack" className="wrap section stack">
      <SectionHead
        label="My Tech Stack"
        title="How One Feature Travels from the Screen to the Cloud."
        note="What I do at each step, told as one story. The highlighted words are the tools I use."
        width={480}
      />
      <ol className="steps">
        {stack.map((step, i) => (
          <li key={step.title} className="step">
            {i < stack.length - 1 && (
              <svg className="rail" aria-hidden="true">
                <line className="rail-track" x1="1" y1="0" x2="1" y2="100%" />
                <line className="rail-line" x1="1" y1="0" x2="1" y2="100%" />
              </svg>
            )}
            <span className="dot" aria-hidden="true" />
            <div className="step-text">
              <h3>{step.title}</h3>
              <p>{withTools(step.text, step.color)}</p>
            </div>
            <Art svg={step.art} />
          </li>
        ))}
      </ol>
    </section>
  )
}
