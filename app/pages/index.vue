<script setup lang="ts">
import ComanderoSection from '../components/sections/ComanderoSection.vue'
import StackSection from '../components/sections/StackSection.vue'
import SectionDots from '../components/ui/SectionDots.vue'
import { useStackedCards } from '../composables/useStackedCards'
import { placeholderSections } from '../utils/placeholderSections'

// Landing full-bleed: sin el layout con padding/footer del starter.
definePageMeta({
  layout: false,
})

const sections = placeholderSections

// Lista para el indicador de secciones (dots a la derecha).
const dotSections = [
  { id: 'hero', label: 'Inicio' },
  { id: 'comandero', label: 'Comandero' },
  ...sections.map(s => ({ id: s.id, label: s.title })),
]

// Root wrapping the stacked sections; the composable scans it for the effect.
const stackRoot = ref<HTMLElement | null>(null)
useStackedCards(stackRoot)
</script>

<template>
  <div class="page">
    <!-- Indicador de secciones (derecha) -->
    <SectionDots :sections="dotSections" />

    <!-- HERO (contenido real más adelante) -->
    <header id="hero" class="hero">
      <div class="hero__content container">
        <p class="hero__eyebrow">
          Riquisimo POS
        </p>
        <h1 class="hero__title">
          El punto de venta<br>para tu negocio
        </h1>
        <p class="hero__sub">
          Placeholder — desliza para ver el efecto de cards apiladas.
        </p>
      </div>
      <div class="hero__hint" aria-hidden="true">
        <img src="/icons/arrow.svg" alt="" class="hero__hint-icon">
      </div>
    </header>

    <!-- STACKED SECTIONS -->
    <main ref="stackRoot" class="stack-root">
      <!-- Sección real: Comandero Digital -->
      <ComanderoSection />

      <!-- Secciones placeholder (contenido real más adelante) -->
      <StackSection
        v-for="section in sections"
        :key="section.id"
        :section="section"
      />
    </main>

    <!-- FOOTER placeholder para cerrar el stack -->
    <footer class="footer">
      <div class="container">
        <p>© {{ new Date().getFullYear() }} Riquisimo POS — placeholder footer.</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: radial-gradient(circle at 50% 28%, rgba(51, 200, 90, 0.18), var(--surface-dark) 62%);
  position: relative;
}

.hero__eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.24em;
  font-weight: 700;
  color: var(--brand);
  font-size: var(--fs-eyebrow);
  margin-bottom: var(--space-3);
}

.hero__title {
  font-family: var(--font-display);
  font-size: clamp(3.4rem, 10vw, 8rem);
  font-weight: 400;
  line-height: 0.92;
  letter-spacing: 0.01em;
}

.hero__sub {
  margin-top: var(--space-4);
  color: var(--text-on-dark-muted);
  max-width: 40ch;
  font-size: 1.02rem;
}

.hero__hint {
  position: absolute;
  bottom: var(--space-6);
  animation: bob 1.6s ease-in-out infinite;
}

.hero__hint-icon {
  width: 46px;
  height: 46px;
  display: block;
  transform: rotate(-90deg); /* la flecha apunta hacia abajo */
  opacity: 0.85;
}

@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(8px);
  }
}

/* Establishes the stacking context for the sticky sections. */
.stack-root {
  position: relative;
}

.footer {
  background: var(--surface-dark);
  color: var(--text-on-dark-muted);
  padding-block: var(--space-8);
  text-align: center;
  position: relative;
  z-index: 1;
}

@media (prefers-reduced-motion: reduce) {
  .hero__hint {
    animation: none;
  }
}
</style>
