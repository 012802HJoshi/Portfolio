import { useRef } from 'react'
import { gsap, MOTION, useGSAP } from '../lib/gsap.js'
import Art from './Art.jsx'

const files = import.meta.glob('../art/strip-*.svg', { query: '?raw', import: 'default', eager: true })
const tiles = Object.keys(files)
  .sort()
  .map((key) => ({ key, svg: files[key], width: Number(files[key].match(/viewBox="0 0 (\d+)/)[1]) }))

export default function ImageStrip() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        // The pictures rise one by one, like a skyline.
        gsap.from('.art', {
          yPercent: 101,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: root.current, start: 'top 88%' },
        })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="strip" aria-hidden="true">
      {tiles.map((tile) => (
        <Art key={tile.key} svg={tile.svg} style={{ flexGrow: tile.width }} />
      ))}
    </div>
  )
}
