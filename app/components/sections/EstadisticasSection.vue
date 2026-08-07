<script setup lang="ts">
// Sección "Estadísticas" — galería de las pantallas de analítica de la app.
// Cada recuadro muestra una captura (componente) de la pantalla de estadísticas.
// Sigue el contrato del efecto apilado.

const shots = [
  { src: '/images/stats-1.png', alt: 'Rendimiento de la semana: ingresos, pedidos y gráfico de ventas' },
  { src: '/images/stats-2.png', alt: 'Ranking de platos, equipo y clientes' },
  { src: '/images/stats-3.png', alt: 'Platos destacados: ranking histórico' },
  { src: '/images/stats-4.png', alt: 'Rendimiento de los últimos 30 días' },
  { src: '/images/stats-5.png', alt: 'Mi equipo y mis clientes' },
]
</script>

<template>
  <section
    id="estadisticas"
    class="stack stats"
    data-stack-section
    aria-labelledby="stats-title"
  >
    <div class="stack__inner" data-stack-inner>
      <div class="stats__bg" aria-hidden="true" />

      <div class="container stats__content">
        <header class="stats__head">
          <p class="stats__eyebrow">Estadísticas</p>
          <h2 id="stats-title" class="stats__title">
            Diseñado para <span class="stats__hl">crecer contigo.</span>
          </h2>
          <p class="stats__lead">
            Ingresos, platos más vendidos, rendimiento de tu equipo y tus mejores
            clientes. Todo en una pantalla, para decidir con datos y no con
            corazonadas.
          </p>
        </header>

        <div class="stats__gallery">
          <figure
            v-for="(shot, i) in shots"
            :key="shot.src"
            class="stats__phone"
            :style="{ '--i': i }"
          >
            <img
              :src="shot.src"
              :alt="shot.alt"
              width="760"
              height="1647"
              loading="lazy"
            >
          </figure>
        </div>
      </div>

      <div class="stack__overlay" data-stack-overlay aria-hidden="true" />
    </div>
  </section>
</template>

<style scoped>
.stack {
  position: sticky;
  top: 0;
  min-height: 100vh;
  display: flex;
}

.stack__inner {
  position: relative;
  flex: 1;
  min-height: 100vh;
  display: flex;
  align-items: center;
  border-radius: var(--radius-section) var(--radius-section) 0 0;
  box-shadow: var(--shadow-section);
  transform-origin: center top;
  will-change: transform;
  overflow: hidden;
  background: var(--surface-dark);
  color: var(--text-on-dark);
}

.stack__overlay {
  position: absolute;
  inset: 0;
  background: #000;
  opacity: 0;
  pointer-events: none;
  z-index: 3;
}

/* Fondo negro con glow violeta (acento de la analítica) */
.stats__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  background:
    radial-gradient(50% 45% at 50% 8%, rgba(124, 92, 255, 0.16), transparent 70%),
    radial-gradient(60% 50% at 50% 108%, rgba(124, 92, 255, 0.14), transparent 72%),
    var(--surface-dark);
}

.stats__content {
  position: relative;
  z-index: 2;
  padding-block: var(--space-12);
  width: 100%;
}

/* -------- Encabezado -------- */
.stats__head {
  text-align: center;
  max-width: 44ch;
  margin: 0 auto var(--space-8);
}

.stats__eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.22em;
  font-size: var(--fs-eyebrow);
  font-weight: 700;
  color: #9b82ff;
  margin-bottom: var(--space-3);
}

.stats__title {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  font-weight: 400;
  line-height: 0.96;
  letter-spacing: 0.01em;
}

.stats__hl {
  background: linear-gradient(100deg, #7c5cff 0%, #b58bff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.stats__lead {
  margin-top: var(--space-4);
  color: #ffffff;
  font-size: 1.05rem;
  line-height: 1.5;
}

/* -------- Galería de pantallas -------- */
.stats__gallery {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: clamp(0.75rem, 2vw, 1.5rem);
  padding-block: var(--space-2);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.stats__gallery::-webkit-scrollbar {
  display: none;
}

.stats__phone {
  flex: none;
  margin: 0;
  width: clamp(140px, 16vw, 180px);
  aspect-ratio: 760 / 1647;
  border-radius: 12% / 5.5%;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.5);
  scroll-snap-align: center;
  animation: stats-float 6s ease-in-out infinite;
  animation-delay: calc(var(--i) * -1.1s);
}

/* Escalonado zig-zag para dar dinamismo */
.stats__phone:nth-child(even) {
  margin-top: clamp(20px, 4vw, 44px);
}

.stats__phone img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

@keyframes stats-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-12px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .stats__phone {
    animation: none;
  }
}

/* -------- Responsive -------- */
@media (max-width: 860px) {
  .stats__gallery {
    justify-content: flex-start;
    padding-inline: var(--container-pad);
    margin-inline: calc(-1 * var(--container-pad));
  }
}
</style>
