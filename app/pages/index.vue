<script setup lang="ts">
import HeroGallery from '../components/hero/HeroGallery.vue'
import ComanderoSection from '../components/sections/ComanderoSection.vue'
import ConfigSection from '../components/sections/ConfigSection.vue'
import EstadisticasSection from '../components/sections/EstadisticasSection.vue'
import FacturaSection from '../components/sections/FacturaSection.vue'
import FaqSection from '../components/sections/FaqSection.vue'
import KdsSection from '../components/sections/KdsSection.vue'
import TestimonialsSection from '../components/sections/TestimonialsSection.vue'
import SectionDots from '../components/ui/SectionDots.vue'
import { useStackedCards } from '../composables/useStackedCards'

// Landing full-bleed: sin el layout con padding/footer del starter.
definePageMeta({
  layout: false,
})

// TODO: enlazar a WhatsApp / formulario de contacto real.
const contactHref = '#'

// Lista para el indicador de secciones (dots a la izquierda).
const dotSections = [
  { id: 'hero', label: 'Inicio' },
  { id: 'comandero', label: 'Comandero' },
  { id: 'kds', label: 'Cocina' },
  { id: 'factura', label: 'Facturas' },
  { id: 'config', label: 'Configuración' },
  { id: 'estadisticas', label: 'Estadísticas' },
  { id: 'testimonios', label: 'Testimonios' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contacto', label: 'Contacto' },
]

// Root wrapping the stacked sections; the composable scans it for the effect.
const stackRoot = ref<HTMLElement | null>(null)
useStackedCards(stackRoot)
</script>

<template>
  <div class="page">
    <!-- Indicador de secciones (derecha) -->
    <SectionDots :sections="dotSections" />

    <!-- HERO -->
    <header id="hero" class="hero">
      <div class="hero__content container">
        <p class="hero__eyebrow">
          Riquisimo POS
        </p>
        <h1 class="hero__title">
          El punto de venta<br>para tu negocio
        </h1>
        <p class="hero__sub">
          Comandas, cocina, facturación al SRI y estadísticas. Todo tu
          restaurante en una sola app, para decidir con datos y no con
          corazonadas.
        </p>
      </div>

      <HeroGallery />

      <div class="hero__hint" aria-hidden="true">
        <img src="/icons/arrow.svg" alt="" class="hero__hint-icon">
      </div>
    </header>

    <!-- STACKED SECTIONS -->
    <main ref="stackRoot" class="stack-root">
      <!-- Secciones reales -->
      <ComanderoSection />
      <KdsSection />
      <FacturaSection />
      <ConfigSection />
      <EstadisticasSection />
      <TestimonialsSection />
      <FaqSection />
    </main>

    <!-- FOOTER con el widget CTA verde -->
    <footer id="contacto" class="footer">
      <div class="container">
        <div class="cta">
          <div class="cta__text">
            <h2 class="cta__title">
              Gestiona mejor. Gana más. Gana con Riquisimo.
            </h2>
            <p class="cta__sub">
              Pedidos, cocina, facturación y estadísticas en una sola app.
              Menos errores, más tiempo y más ventas para tu negocio.
            </p>
          </div>
          <a class="cta__btn" :href="contactHref">Hablar con un asesor</a>
        </div>

        <p class="footer__legal">
          © {{ new Date().getFullYear() }} Riquisimo POS
        </p>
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
  position: relative;
  overflow: hidden;
  padding-block: clamp(3rem, 8vh, 6rem);
  background: #04070c; /* fallback */
}

/* Fondo con imagen aurora + zoom lento sutil */
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  background: url('/images/aurora-hero.jpg') center / cover;
  animation: hero-zoom 26s ease-in-out infinite alternate;
}

@keyframes hero-zoom {
  from { transform: scale(1); }
  to { transform: scale(1.12); }
}

.hero__content,
.hero__hint,
.hero :deep(.gallery) {
  position: relative;
  z-index: 1;
}

.hero__content {
  display: flex;
  flex-direction: column;
  align-items: center;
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
  font-size: clamp(2.6rem, 7.5vw, 5.5rem);
  font-weight: 400;
  line-height: 0.92;
  letter-spacing: 0.01em;
  color: #ffffff;
}

.hero__sub {
  margin-top: var(--space-4);
  color: rgba(255, 255, 255, 0.85);
  max-width: 46ch;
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
  position: relative;
  z-index: 1;
}

/* -------- Widget CTA verde en el footer -------- */
.cta {
  display: grid;
  grid-template-columns: 1.4fr auto;
  align-items: center;
  gap: clamp(1.5rem, 5vw, 4rem);
  padding: clamp(2rem, 5vw, 3.5rem);
  border-radius: 32px;
  background: linear-gradient(135deg, var(--brand) 0%, var(--brand-strong) 100%);
  box-shadow: 0 30px 70px color-mix(in srgb, var(--brand) 28%, transparent);
}

.cta__title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4.5vw, 3.4rem);
  font-weight: 400;
  line-height: 0.98;
  letter-spacing: 0.01em;
  color: #05130a;
  max-width: 18ch;
}

.cta__sub {
  margin-top: var(--space-2);
  color: rgba(5, 19, 10, 0.8);
  font-size: 1.02rem;
  line-height: 1.5;
  max-width: 52ch;
}

.cta__btn {
  justify-self: end;
  display: inline-block;
  white-space: nowrap;
  background: #0a0a0a;
  color: #ffffff;
  font-weight: 700;
  font-size: 1.05rem;
  padding: 1.1em 2em;
  border-radius: var(--radius-pill);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.25);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.cta__btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 34px rgba(0, 0, 0, 0.32);
}

.footer__legal {
  margin-top: var(--space-6);
  text-align: center;
  font-size: 0.9rem;
}

@media (max-width: 780px) {
  .cta {
    grid-template-columns: 1fr;
    text-align: center;
    justify-items: center;
  }

  .cta__sub {
    margin-inline: auto;
  }

  .cta__btn {
    justify-self: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__hint,
  .hero::before {
    animation: none;
  }
}
</style>
