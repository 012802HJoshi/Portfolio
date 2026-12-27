import { useCallback, useEffect, useState } from 'react'
import BuildProcess from './components/BuildProcess.jsx'
import Contact from './components/Contact.jsx'
import DeveloperInfo from './components/DeveloperInfo.jsx'
import FireStrip from './components/FireStrip.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ImageStrip from './components/ImageStrip.jsx'
import SelectedWork from './components/SelectedWork.jsx'
import TechStack from './components/TechStack.jsx'
import { ScrollTrigger } from './lib/gsap.js'
import { useSmoothLinks } from './lib/useSmoothLinks.js'

export default function App() {
  // The footer shows a small copy of the fire, so both share this canvas.
  const [thumb, setThumb] = useState(null)
  // Set a moment later, so that the page answers taps before the fire is prepared.
  const thumbRef = useCallback((canvas) => {
    const timer = setTimeout(() => setThumb(canvas), 50)
    return () => clearTimeout(timer)
  }, [])
  useSmoothLinks()

  // Text changes height when the fonts arrive, so measure the scroll positions again.
  useEffect(() => {
    // The pinned Build Process also makes the page longer, so a link such as /#contact has to be found again.
    const fresh = performance.getEntriesByType('navigation')[0]?.type === 'navigate'
    const target = fresh && location.hash && document.getElementById(location.hash.slice(1))
    let moved = false
    const onMove = () => (moved = true)
    const moves = ['wheel', 'touchstart', 'keydown', 'pointerdown']
    moves.forEach((name) => addEventListener(name, onMove, { once: true, passive: true }))
    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh()
      if (target && !moved) target.scrollIntoView()
    })
    return () => moves.forEach((name) => removeEventListener(name, onMove))
  }, [])

  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <FireStrip thumb={thumb} />
        <DeveloperInfo />
        <SelectedWork />
        <TechStack />
        <BuildProcess />
        <Contact />
      </main>
      <ImageStrip />
      <Footer thumbRef={thumbRef} />
    </>
  )
}
