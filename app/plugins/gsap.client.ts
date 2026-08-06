// Registers GSAP + ScrollTrigger once, client-side only.
// Exposed via `useNuxtApp().$gsap` and `$ScrollTrigger`.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default defineNuxtPlugin(() => {
  gsap.registerPlugin(ScrollTrigger)

  return {
    provide: {
      gsap,
      ScrollTrigger,
    },
  }
})
