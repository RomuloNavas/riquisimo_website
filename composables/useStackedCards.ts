import type { Ref } from 'vue'

/**
 * Stacked-cards scroll effect (neiry.ru style).
 *
 * Each section is `position: sticky; top: 0` so it pins to the top while the
 * next section scrolls up and overlaps it (the rounded top corners create the
 * "stack of cards" look). GSAP ScrollTrigger adds depth: as a section is
 * covered it scales down slightly and dims via an overlay, so it reads as a
 * card sliding *behind* the one on top.
 *
 * Usage:
 *   const root = ref<HTMLElement | null>(null)
 *   useStackedCards(root)
 * where `root` wraps elements matching `[data-stack-section]`, each containing
 * a `[data-stack-inner]` element and a `[data-stack-overlay]` element.
 */
export function useStackedCards(root: Ref<HTMLElement | null>) {
  const { $gsap, $ScrollTrigger } = useNuxtApp()

  onMounted(() => {
    // Respect users who prefer reduced motion — skip the animation entirely.
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReduced || !root.value) return

    const ctx = $gsap.context(() => {
      const sections = Array.from(
        root.value!.querySelectorAll<HTMLElement>('[data-stack-section]'),
      )

      sections.forEach((section, index) => {
        // The last section is never covered, so nothing to animate.
        if (index === sections.length - 1) return

        const inner = section.querySelector<HTMLElement>('[data-stack-inner]')
        const overlay =
          section.querySelector<HTMLElement>('[data-stack-overlay]')
        if (!inner) return

        const tl = $gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })

        tl.to(
          inner,
          {
            scale: 0.92,
            y: -40,
            ease: 'none',
          },
          0,
        )

        if (overlay) {
          tl.to(overlay, { opacity: 0.5, ease: 'none' }, 0)
        }
      })

      // Recalculate once images/fonts settle.
      $ScrollTrigger.refresh()
    }, root.value)

    // Cleanup on unmount / HMR.
    onBeforeUnmount(() => ctx.revert())
  })
}
