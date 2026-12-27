import { useEffect, useRef, useState } from 'react'
import drawing from '../art/process.svg?raw'
import { stages } from '../data/site.js'
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../lib/gsap.js'
import Art from './Art.jsx'
import SectionHead from './SectionHead.jsx'

const isOn = (piece, stage) => piece.dataset.on.split(' ').includes(String(stage + 1))

const COUNT = stages.length
const BUILD = stages.findIndex((s) => s.name === 'Build')

export default function BuildProcess() {
  const root = useRef(null)
  const pin = useRef(null)
  const shown = useRef(null)
  const change = useRef(null)
  const [stage, setStage] = useState(0)

  // While the section is pinned, scrolling moves through the stages.
  useGSAP(
    () => {
      gsap.matchMedia().add(`${MOTION} and (min-height: 600px)`, () => {
        const section = root.current
        section.classList.add('is-pinned')
        const follow = (self) => setStage(Math.min(COUNT - 1, Math.floor(self.progress * COUNT)))
        pin.current = ScrollTrigger.create({
          trigger: '.process-stage',
          start: 'top top',
          // A fifth of the screen height per stage: about two turns of a mouse wheel.
          end: () => `+=${window.innerHeight * COUNT * 0.2}`,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: follow,
          onRefresh: follow,
        })
        return () => {
          section.classList.remove('is-pinned')
          pin.current = null
        }
      })
    },
    { scope: root },
  )

  useEffect(() => () => void (shown.current = null), [])

  // Swap the parts of the drawing. Every part is in the SVG already; its classes say how it arrives:
  // "drop" lands from above, "fade" appears in place, "scan" sweeps up and down, the rest rise.
  useGSAP(
    () => {
      const pieces = gsap.utils.toArray('.piece', root.current)
      const is = (name) => (piece) => piece.classList.contains(name)
      const lines = (list) => list.flatMap((piece) => [...piece.querySelectorAll('.draw')])
      const first = shown.current === null
      const arriving = pieces.filter((p) => isOn(p, stage) && (first || !isOn(p, shown.current)))
      const leaving = pieces.filter((p) => !isOn(p, stage))
      const staying = pieces.filter((p) => isOn(p, stage) && !arriving.includes(p))
      // During Build the top floor hangs above its place. In every other stage it is down.
      const rest = (_, p) => (is('lift')(p) && stage === BUILD ? -36 : 0)
      shown.current = stage
      change.current?.kill()
      if (first || !matchMedia(MOTION).matches) {
        gsap.set(pieces, { y: rest, autoAlpha: (_, p) => (isOn(p, stage) ? 1 : 0) })
        gsap.set(lines(pieces), { drawSVG: '100%' })
        return
      }
      // One timeline per change, so that a quick scroll past a stage can stop all of it at once.
      const tl = (change.current = gsap.timeline())
      if (leaving.length) tl.to(leaving, { autoAlpha: 0, duration: 0.3, ease: 'power1.out' }, 0)
      if (staying.length) tl.to(staying, { y: rest, autoAlpha: 1, duration: 0.6, ease: 'power2.inOut' }, 0)

      const arrive = (list, from, to, start, spread) => {
        if (list.length) gsap.set(list, { ...from, autoAlpha: 0 })
        list.forEach((piece, i) => {
          tl.to(piece, { y: rest(i, piece), autoAlpha: 1, ...to }, start + (i / list.length) * spread)
        })
      }
      const drops = arriving.filter(is('drop'))
      const fades = arriving.filter(is('fade'))
      const scans = arriving.filter(is('scan'))
      const rises = arriving.filter((p) => ![...drops, ...fades, ...scans].includes(p))
      arrive(fades, { y: 0 }, { duration: 0.4, ease: 'power1.out' }, 0.05, 0.1)
      arrive(rises, { y: 24 }, { duration: 0.6, ease: 'power3.out' }, 0, 0.4)
      arrive(drops, { y: -60 }, { duration: 0.6, ease: 'bounce.out' }, 0.1, 0.45)
      if (scans.length) {
        gsap.set(scans, { y: 72, autoAlpha: 0 })
        tl.to(scans, { autoAlpha: 1, duration: 0.2 }, 0.1)
        tl.to(scans, { y: -74, duration: 0.9, ease: 'sine.inOut' }, 0.15)
        tl.to(scans, { y: 0, duration: 0.6, ease: 'sine.inOut' }, 1.05)
      }
      if (lines(arriving).length) gsap.set(lines(arriving), { drawSVG: '0%' })
      const drawn = lines([...arriving, ...staying])
      if (drawn.length) tl.to(drawn, { drawSVG: '100%', duration: 0.8, ease: 'power2.inOut' }, 0.15)
    },
    { scope: root, dependencies: [stage], revertOnUpdate: false },
  )

  const pick = (i) => {
    const trigger = pin.current
    if (!trigger) return setStage(i)
    // Go to the middle of that stage's share of the scroll, so that scroll and stage agree.
    gsap.to(window, {
      scrollTo: { y: trigger.start + ((i + 0.5) / COUNT) * (trigger.end - trigger.start), autoKill: true },
      duration: 0.7,
      ease: 'power2.inOut',
      overwrite: 'auto',
    })
  }

  return (
    <section ref={root} id="process" className="wrap process">
      <div className="process-stage">
        <SectionHead
          label="Build Process"
          title="How I Take a Backend from an Idea to a Live Server."
          note="The six stages of the software life cycle, and what I do at each one. Pick one to see it."
          width={440}
        />
        <div className="stage-texts">
          {stages.map((s, i) => (
            <div key={s.name} className="stage-text" data-active={i === stage} aria-hidden={i !== stage}>
              <h3>
                0{i + 1} - {s.name}
              </h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <Art svg={drawing} className="stage-art" role="img" aria-label={stages[stage].alt} />
        <div className="stage-picker" role="group" aria-label="Build stages">
          {stages.map((s, i) => (
            <button key={s.name} type="button" aria-pressed={i === stage} onClick={() => pick(i)}>
              <span>0{i + 1}</span>
              <span className="dash"> - </span>
              <span>{s.name}</span>
            </button>
          ))}
          <div className="stage-bar">
            <div style={{ transform: `scaleX(${(stage + 1) / COUNT})` }} />
          </div>
        </div>
      </div>
    </section>
  )
}
