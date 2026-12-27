import { useRef } from 'react'
import { facts, resume } from '../data/site.js'
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../lib/gsap.js'
import PillButton from './PillButton.jsx'

export default function DeveloperInfo() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        // Rows come in one after another and the line under each one draws across.
        // Rows already on the screen stay as they are, because the page shows before this code runs.
        const below = gsap.utils.toArray('.fact').filter((row) => row.getBoundingClientRect().top > window.innerHeight)
        if (!below.length) return
        gsap.set(below.flatMap((row) => [...row.children]), { y: 16, opacity: 0 })
        gsap.set(below, { '--draw': 0 })
        ScrollTrigger.batch(below, {
          start: 'top 92%',
          onEnter: (rows) =>
            rows.forEach((row, i) => {
              const delay = i * 0.07
              gsap.to(row.querySelectorAll('dt, dd'), { y: 0, opacity: 1, duration: 0.6, delay, ease: 'power2.out' })
              gsap.to(row, { '--draw': 1, duration: 0.9, delay, ease: 'power3.inOut' })
            }),
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="about" className="wrap about">
      <h2 className="eyebrow">Developer Information</h2>
      <dl>
        {facts.map(([name, value]) => (
          <div key={name} className="fact">
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        <div id="resume" className="fact fact-resume">
          <dt>Resume</dt>
          <dd>
            <PillButton label="VIEW" href={resume.href} described={resume.label} external={resume.external} />
          </dd>
        </div>
      </dl>
    </section>
  )
}
