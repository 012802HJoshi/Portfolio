import { gsap, MOTION, useGSAP } from './gsap.js'

// Links to a section on this page scroll there smoothly and move keyboard focus with them.
export function useSmoothLinks() {
  useGSAP((_, contextSafe) => {
    const onClick = contextSafe((event) => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey) return
      const link = event.target.closest('a[href^="#"]')
      const target = link && document.getElementById(link.hash.slice(1))
      if (!target) return
      event.preventDefault()
      const arrive = () => {
        target.setAttribute('tabindex', '-1')
        target.focus({ preventScroll: true })
      }
      history.pushState(null, '', link.hash)
      const y = link.hash === '#home' ? 0 : target
      if (matchMedia(MOTION).matches) {
        gsap.to(window, {
          scrollTo: { y, autoKill: true },
          duration: 1.1,
          ease: 'power3.inOut',
          overwrite: 'auto',
          onComplete: arrive,
        })
      } else {
        gsap.set(window, { scrollTo: y })
        arrive()
      }
    })
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  })
}
