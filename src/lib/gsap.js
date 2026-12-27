import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin, DrawSVGPlugin)

// Don't use "once: true" in a ScrollTrigger. When the page opens already scrolled (a link to #contact, or a
// reload halfway down), those triggers remove themselves while others are being set up, and GSAP crashes.

// Every animation sits behind this check, so visitors who ask for less motion get a still page.
export const MOTION = '(prefers-reduced-motion: no-preference)'

export { gsap, ScrollTrigger, useGSAP }
