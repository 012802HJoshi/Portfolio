import { useRef } from 'react'
import { projectRows } from '../data/site.js'
import { gsap, MOTION, useGSAP } from '../lib/gsap.js'
import { typeIn } from '../lib/typeIn.js'
import Art from './Art.jsx'
import SectionHead from './SectionHead.jsx'

export default function SelectedWork() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        // Each picture uncovers from the bottom up, and code types itself in.
        const undo = gsap.utils.toArray('.project', root.current).map((project) => {
          const typing = typeIn(project.querySelectorAll('[data-type]'), project.querySelector('.caret'))
          const tl = gsap.timeline({ scrollTrigger: { trigger: project, start: 'top 82%' } })
          tl.fromTo(
            project.querySelector('.art'),
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut' },
          )
            .from(project.querySelector('svg'), { scale: 1.12, duration: 1.4, ease: 'power3.out' }, 0)
            .from(project.querySelector('figcaption'), { y: 16, autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, 0.6)
          if (typing) tl.add(typing.tween, 0.9)
          return typing?.restore
        })
        return () => undo.forEach((restore) => restore?.())
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="work" className="wrap section work">
      <SectionHead
        label="Selected Work"
        title="Projects in Backend, Cloud and CI/CD. For Each One: What I Built, the Tools I Used, and Why I Chose Them."
        width={560}
      />
      {projectRows.map((row) => (
        <div key={row.projects[0].title} className={`work-row work-row-${row.align}`}>
          {row.projects.map((project) => (
            <figure key={project.title} className={`project project-${project.size}`}>
              <Art svg={project.art} />
              <figcaption>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      ))}
    </section>
  )
}
