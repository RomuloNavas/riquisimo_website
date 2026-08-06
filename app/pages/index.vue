<script setup lang="ts">
import StackSection from '../components/sections/StackSection.vue'
import { useStackedCards } from '../composables/useStackedCards'
import { placeholderSections } from '../utils/placeholderSections'

// Landing full-bleed: sin el layout con padding/footer del starter.
definePageMeta({
  layout: false,
})

const sections = placeholderSections

// Root wrapping the stacked sections; the composable scans it for the effect.
const stackRoot = ref<HTMLElement | null>(null)
useStackedCards(stackRoot)
</script>

<template>
  <div class="page">
    <!-- HERO (contenido real más adelante) -->
    <header class="hero">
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
        ↓
      </div>
    </header>

    <!-- STACKED SECTIONS -->
    <main ref="stackRoot" class="stack-root">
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
  background: radial-gradient(circle at 50% 30%, rgba(232, 168, 56, 0.15), var(--surface-dark) 60%);
  position: relative;
}

.hero__eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--brand);
  font-size: var(--fs-eyebrow);
  margin-bottom: var(--space-3);
}

.hero__title {
  font-size: clamp(2.5rem, 7vw, 5rem);
  font-weight: 800;
  line-height: 1.05;
}

.hero__sub {
  margin-top: var(--space-4);
  color: var(--text-on-dark-muted);
  max-width: 34ch;
}

.hero__hint {
  position: absolute;
  bottom: var(--space-6);
  font-size: 1.5rem;
  color: var(--text-on-dark-muted);
  animation: bob 1.6s ease-in-out infinite;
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
