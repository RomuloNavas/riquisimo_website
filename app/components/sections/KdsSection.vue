<script setup lang="ts">
// Sección "KDS" (Kitchen Display System) — pantalla de cocina.
// Dark, aurora morado/magenta, acentos en naranja (--secondary).
// Sigue el contrato del efecto apilado: [data-stack-section] > [data-stack-inner] + [data-stack-overlay].

const features = [
  'Cambia el estado en un toque',
  'Aviso de "listo" a la sala, sin cruzar palabra',
  'Tiempos de cada pedido a la vista',
  'Filtros para una cocina más organizada',
]
</script>

<template>
  <section
    id="kds"
    class="stack kds"
    data-stack-section
    aria-labelledby="kds-title"
  >
    <div class="stack__inner" data-stack-inner>
      <!-- Fondo aurora morado/magenta (imagen ya difuminada) -->
      <div class="kds__bg" aria-hidden="true" />

      <div class="container kds__grid">
        <!-- Texto -->
        <div class="kds__copy">
          <p class="kds__eyebrow">Pantalla de Cocina</p>
          <h2 id="kds-title" class="kds__title">
            Toda la cocina,
            <span class="kds__hl">en una sola pantalla.</span>
          </h2>
          <p class="kds__lead">
            Tu equipo ve qué prepara, cambia el estado y la sala recibe el aviso
            de "listo" sin cruzar palabra. Mira los tiempos de los pedidos y usa
            nuestros filtros para tener una cocina más organizada.
          </p>

          <ul class="kds__features">
            <li v-for="item in features" :key="item" class="kds__feature">
              <svg class="kds__check" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M12 1.25C6.06294 1.25 1.25 6.06294 1.25 12C1.25 17.9371 6.06294 22.75 12 22.75C17.9371 22.75 22.75 17.9371 22.75 12C22.75 6.06294 17.9371 1.25 12 1.25ZM16.5303 8.46967C16.8232 8.76256 16.8232 9.23744 16.5303 9.53033L11.5303 14.5303C11.3897 14.671 11.1989 14.75 11 14.75C10.8011 14.75 10.6103 14.671 10.4697 14.5303L8.46967 12.5303C8.17678 12.2374 8.17678 11.7626 8.46967 11.4697C8.76256 11.1768 9.23744 11.1768 9.53033 11.4697L11 12.9393L15.4697 8.46967C15.7626 8.17678 16.2374 8.17678 16.5303 8.46967Z"
                  fill="currentColor"
                />
              </svg>
              {{ item }}
            </li>
          </ul>
        </div>

        <!-- Screenshot con esquinas tipo iPhone (temporal) -->
        <div class="kds__device-wrap">
          <div class="kds__glow" aria-hidden="true" />
          <img
            class="kds__screen"
            src="/images/kds-app.png"
            alt="Pantalla de cocina (KDS) de Riquisimo POS"
            width="1179"
            height="2556"
            loading="lazy"
          >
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
  background: var(--surface-light);
  color: var(--text-on-light);
}

.stack__overlay {
  position: absolute;
  inset: 0;
  background: #000;
  opacity: 0;
  pointer-events: none;
  z-index: 3;
}

/* -------- Fondo claro con tinte de marca muy sutil (naranja) -------- */
.kds__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  background:
    radial-gradient(45% 50% at 88% 38%, rgba(254, 102, 3, 0.12), transparent 70%),
    radial-gradient(42% 42% at 58% 92%, rgba(254, 102, 3, 0.08), transparent 72%),
    var(--surface-light);
}

/* -------- Layout -------- */
.kds__grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: clamp(2rem, 6vw, 5rem);
  padding-block: var(--space-12);
  width: 100%;
}

/* -------- Copy -------- */
.kds__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.55em;
  text-transform: uppercase;
  letter-spacing: 0.22em;
  font-size: var(--fs-eyebrow);
  font-weight: 700;
  color: var(--secondary);
  margin-bottom: var(--space-3);
}

.kds__eyebrow::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--secondary);
  box-shadow: 0 0 12px var(--secondary);
}

.kds__title {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  font-weight: 400;
  line-height: 0.94;
  letter-spacing: 0.01em;
  max-width: 15ch;
}

.kds__hl {
  background: linear-gradient(100deg, #d24f00 0%, var(--secondary) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.kds__lead {
  margin-top: var(--space-4);
  color: var(--text-on-light-muted);
  max-width: 48ch;
  font-size: 1.05rem;
  line-height: 1.5;
}

.kds__features {
  list-style: none;
  margin: var(--space-6) 0 0;
  padding: 0;
  display: grid;
  gap: var(--space-2);
}

.kds__feature {
  display: flex;
  align-items: center;
  gap: 0.7em;
  font-size: 1.08rem;
  font-weight: 500;
}

.kds__check {
  flex: none;
  width: 24px;
  height: 24px;
  color: var(--secondary); /* disco naranja; el check calado muestra el fondo */
}

/* -------- Device / screenshot -------- */
.kds__device-wrap {
  position: relative;
  display: flex;
  justify-content: center;
}

.kds__glow {
  position: absolute;
  inset: -18% -6%;
  background: radial-gradient(
    circle at 50% 45%,
    color-mix(in srgb, var(--secondary) 28%, transparent),
    transparent 66%
  );
  filter: blur(58px);
  z-index: 0;
}

.kds__screen {
  position: relative;
  z-index: 1;
  width: min(300px, 78vw);
  aspect-ratio: 1179 / 2556;
  object-fit: cover;
  display: block;
  border-radius: 13% / 6%;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 30px 60px rgba(30, 20, 15, 0.28);
  animation: kds-float 6s ease-in-out infinite;
}

@keyframes kds-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-14px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .kds__screen {
    animation: none;
  }
}

/* -------- Responsive -------- */
@media (max-width: 860px) {
  .kds__grid {
    grid-template-columns: 1fr;
    text-align: center;
    gap: var(--space-8);
  }

  .kds__title,
  .kds__lead {
    max-width: none;
    margin-inline: auto;
  }

  .kds__features {
    justify-items: center;
  }

  .kds__feature {
    justify-content: center;
  }
}
</style>
