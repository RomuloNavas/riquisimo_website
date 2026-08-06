<script setup lang="ts">
// Sección "Comandero Digital" — showcase de toma de pedidos para meseros.
// Sigue el contrato del efecto apilado: [data-stack-section] > [data-stack-inner] + [data-stack-overlay].

const features = [
  'Toma nota en la mesa',
  'Envía a cocina en tiempo real',
  'Cobra desde la app',
  'Sin licencias por dispositivo',
]
</script>

<template>
  <section
    id="comandero"
    class="stack comandero"
    data-stack-section
    aria-labelledby="comandero-title"
  >
    <div class="stack__inner" data-stack-inner>
      <!-- Fondo aurora verde/teal con blur (solo esta sección) -->
      <div class="comandero__bg" aria-hidden="true" />

      <div class="container comandero__grid">
        <!-- Texto -->
        <div class="comandero__copy">
          <p class="comandero__eyebrow">Comandero Digital</p>
          <h2 id="comandero-title" class="comandero__title">
            Tu equipo toma comanda
            <span class="comandero__hl">desde su móvil.</span>
          </h2>
          <p class="comandero__lead">
            Cualquier móvil se convierte en comandero. Toma nota en la mesa,
            envía a cocina en tiempo real, cobra desde la app.
            <strong>Sin licencias por dispositivo.</strong>
          </p>

          <ul class="comandero__features">
            <li v-for="item in features" :key="item" class="comandero__feature">
              <svg
                class="comandero__check"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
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
        <div class="comandero__device-wrap">
          <div class="comandero__glow" aria-hidden="true" />
          <img
            class="comandero__screen"
            src="/images/comandero-app.png"
            alt="Pantalla de toma de pedidos de Riquisimo POS mostrando las mesas del local"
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
  background: #001824; /* base navy para el aurora */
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

/* -------- Fondo aurora (imagen ya difuminada, sin blur CSS) -------- */
.comandero__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  background-image: url('/images/aurora-comandero.jpg');
  background-size: cover;
  background-position: center right;
}

/* Velo para asegurar legibilidad del texto (más oscuro a la izquierda) */
.comandero__bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(0, 8, 14, 0.82) 0%, rgba(0, 8, 14, 0.35) 45%, rgba(0, 8, 14, 0) 70%),
    linear-gradient(0deg, rgba(0, 6, 10, 0.55) 0%, rgba(0, 6, 10, 0) 40%);
}

/* -------- Layout -------- */
.comandero__grid {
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
.comandero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.55em;
  text-transform: uppercase;
  letter-spacing: 0.22em;
  font-size: var(--fs-eyebrow);
  font-weight: 700;
  color: var(--brand);
  margin-bottom: var(--space-3);
}

.comandero__eyebrow::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--brand);
  box-shadow: 0 0 12px var(--brand);
}

.comandero__title {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  font-weight: 400;
  line-height: 0.94;
  letter-spacing: 0.01em;
  max-width: 15ch;
}

.comandero__hl {
  background: linear-gradient(100deg, var(--brand) 0%, var(--focus) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.comandero__lead {
  margin-top: var(--space-4);
  color: #ffffff;
  max-width: 46ch;
  font-size: 1.05rem;
  line-height: 1.5;
}

.comandero__lead strong {
  color: var(--text-on-dark);
  font-weight: 600;
}

.comandero__features {
  list-style: none;
  margin: var(--space-6) 0 0;
  padding: 0;
  display: grid;
  gap: var(--space-2);
}

.comandero__feature {
  display: flex;
  align-items: center;
  gap: 0.7em;
  font-size: 1.08rem;
  font-weight: 500;
}

.comandero__check {
  flex: none;
  width: 24px;
  height: 24px;
  color: #ffffff; /* disco blanco; el check queda calado */
}


/* -------- Device / phone mockup -------- */
.comandero__device-wrap {
  position: relative;
  display: flex;
  justify-content: center;
}

.comandero__glow {
  position: absolute;
  inset: -18% -6%;
  background: radial-gradient(
    circle at 50% 45%,
    color-mix(in srgb, var(--brand) 60%, transparent),
    color-mix(in srgb, var(--brand) 22%, transparent) 45%,
    transparent 68%
  );
  filter: blur(58px);
  z-index: 0;
}

.comandero__screen {
  position: relative;
  z-index: 1;
  width: min(300px, 78vw);
  aspect-ratio: 1179 / 2556;
  object-fit: cover;
  display: block;
  /* esquinas tipo iPhone (radios en %/% para que queden circulares al escalar) */
  border-radius: 13% / 6%;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 34px 70px rgba(0, 0, 0, 0.55);
  animation: comandero-float 6s ease-in-out infinite;
}

@keyframes comandero-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-14px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .comandero__screen {
    animation: none;
  }
}

/* -------- Responsive -------- */
@media (max-width: 860px) {
  .comandero__grid {
    grid-template-columns: 1fr;
    text-align: center;
    gap: var(--space-8);
  }

  .comandero__title,
  .comandero__lead {
    max-width: none;
    margin-inline: auto;
  }

  .comandero__features {
    justify-items: center;
  }

  .comandero__feature {
    justify-content: center;
  }
}
</style>
