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
        <div class="hero__brand">
          <img
            class="hero__icon"
            src="/icons/app-icon.svg"
            alt=""
            width="72"
            height="72"
          >
          <span class="hero__brandname">Riquisimo POS</span>
        </div>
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

        <div class="footer__info">
          <div class="footer__brand">
            <img
              class="footer__icon"
              src="/icons/app-icon.svg"
              alt="Riquisimo POS"
              width="56"
              height="56"
            >
            <div>
              <p class="footer__name">Riquisimo POS</p>
              <p class="footer__tag">El punto de venta para tu negocio.</p>
            </div>
          </div>

          <div class="footer__contact">
            <a class="footer__row" href="tel:+593987065426">
              <span class="footer__ico" aria-hidden="true">📞</span>
              +593 98 706 5426
            </a>
            <p class="footer__row">
              <span class="footer__ico" aria-hidden="true">📍</span>
              República del Salvador y Portugal, edificio Athos
            </p>
          </div>
        </div>

        <p class="footer__legal">
          © {{ new Date().getFullYear() }} Riquisimo POS · Hecho en Ecuador 🇪🇨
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

.hero__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: var(--space-4);
}

.hero__icon {
  width: clamp(56px, 8vw, 76px);
  height: clamp(56px, 8vw, 76px);
  border-radius: 20px;
  box-shadow: 0 10px 30px color-mix(in srgb, var(--brand) 35%, transparent);
}

.hero__brandname {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  letter-spacing: 0.02em;
  color: #fff;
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

/* Establishes the stacking context for the sticky sections.
   `isolation: isolate` contiene los z-index internos para que no compitan con
   el footer (que debe seguir apareciendo por encima al final). */
.stack-root {
  position: relative;
  isolation: isolate;
}

/* Orden de apilamiento explícito: cada sección posterior queda por encima de la
   anterior. Sin esto, las tarjetas del marquee de Testimonios (promovidas a su
   propia capa GPU por `will-change`/animación) podían pintarse por encima de la
   sección de FAQ durante el scroll. */
.stack-root > :deep(section:nth-child(1)) { z-index: 1; }
.stack-root > :deep(section:nth-child(2)) { z-index: 2; }
.stack-root > :deep(section:nth-child(3)) { z-index: 3; }
.stack-root > :deep(section:nth-child(4)) { z-index: 4; }
.stack-root > :deep(section:nth-child(5)) { z-index: 5; }
.stack-root > :deep(section:nth-child(6)) { z-index: 6; }
.stack-root > :deep(section:nth-child(7)) { z-index: 7; }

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

/* -------- Footer info (icono + contacto) -------- */
.footer__info {
  margin-top: var(--space-8);
  padding-top: var(--space-6);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

.footer__brand {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.footer__icon {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  flex: none;
}

.footer__name {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.5rem;
  color: #fff;
  letter-spacing: 0.02em;
}

.footer__tag {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-on-dark-muted);
}

.footer__contact {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.footer__row {
  display: flex;
  align-items: center;
  gap: 0.55em;
  margin: 0;
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.98rem;
  text-decoration: none;
  transition: color 0.2s ease;
}

a.footer__row:hover {
  color: var(--brand);
}

.footer__ico {
  font-size: 1.05rem;
}

.footer__legal {
  margin-top: var(--space-6);
  text-align: center;
  font-size: 0.9rem;
}

@media (max-width: 640px) {
  .footer__info {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: var(--space-5);
  }

  .footer__brand {
    flex-direction: column;
    text-align: center;
    gap: 0.6rem;
  }

  .footer__contact {
    align-items: center;
  }

  .footer__row {
    justify-content: center;
  }
}

@media (max-width: 780px) {
  .cta {
    grid-template-columns: 1fr;
    text-align: center;
    justify-items: center;
    gap: var(--space-5);
  }

  .cta__title {
    margin-inline: auto;
  }

  .cta__sub {
    margin-inline: auto;
  }

  .cta__btn {
    justify-self: center;
  }
}

@media (max-width: 480px) {
  .cta {
    padding: var(--space-6) var(--space-5);
  }

  .cta__btn {
    width: 100%;
    text-align: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__hint,
  .hero::before {
    animation: none;
  }
}
</style>
