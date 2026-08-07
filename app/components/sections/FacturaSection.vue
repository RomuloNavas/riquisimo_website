<script setup lang="ts">
// Sección "Factura Electrónica (SRI)".
// Dark, mismo UI que Comandero/KDS, acento cian (--focus).

const features = [
  'Autorización del SRI en segundos',
  'Comprobante enviado por email al cliente',
  'Estado de cada factura en tiempo real',
  'Filtra y encuentra cualquier comprobante',
]
</script>

<template>
  <section
    id="factura"
    class="stack factura"
    data-stack-section
    aria-labelledby="factura-title"
  >
    <div class="stack__inner" data-stack-inner>
      <div class="factura__bg" aria-hidden="true" />

      <div class="container factura__grid">
        <!-- Texto -->
        <div class="factura__copy">
          <p class="factura__eyebrow">Factura Electrónica</p>
          <h2 id="factura-title" class="factura__title">
            Factura electrónica,
            <span class="factura__hl">enlazada al SRI.</span>
          </h2>
          <p class="factura__lead">
            Emite comprobantes autorizados sin salir de Riquisimo. Cada venta se
            factura y se envía al SRI en segundos, con su estado en tiempo real y
            envío por email a tus clientes.
          </p>

          <ul class="factura__features">
            <li v-for="item in features" :key="item" class="factura__feature">
              <svg class="factura__check" viewBox="0 0 24 24" aria-hidden="true">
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
        <div class="factura__device-wrap">
          <div class="factura__glow" aria-hidden="true" />
          <img
            class="factura__screen"
            src="/images/factura-app.png"
            alt="Pantalla de facturas electrónicas de Riquisimo POS, autorizadas por el SRI"
            width="760"
            height="1647"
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

/* Fondo claro con tinte cian muy sutil */
.factura__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  background:
    radial-gradient(45% 50% at 88% 38%, rgba(34, 210, 229, 0.12), transparent 70%),
    radial-gradient(42% 42% at 58% 92%, rgba(34, 210, 229, 0.07), transparent 72%),
    var(--surface-light);
}

/* -------- Layout -------- */
.factura__grid {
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
.factura__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.55em;
  text-transform: uppercase;
  letter-spacing: 0.22em;
  font-size: var(--fs-eyebrow);
  font-weight: 700;
  color: var(--focus);
  margin-bottom: var(--space-3);
}

.factura__eyebrow::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--focus);
  box-shadow: 0 0 12px var(--focus);
}

.factura__title {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  font-weight: 400;
  line-height: 0.94;
  letter-spacing: 0.01em;
  max-width: 15ch;
}

.factura__hl {
  background: linear-gradient(100deg, #0a94a8 0%, #17b6cc 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.factura__lead {
  margin-top: var(--space-4);
  color: var(--text-on-light-muted);
  max-width: 48ch;
  font-size: 1.05rem;
  line-height: 1.5;
}

.factura__features {
  list-style: none;
  margin: var(--space-6) 0 0;
  padding: 0;
  display: grid;
  gap: var(--space-2);
}

.factura__feature {
  display: flex;
  align-items: center;
  gap: 0.7em;
  font-size: 1.08rem;
  font-weight: 500;
}

.factura__check {
  flex: none;
  width: 24px;
  height: 24px;
  color: var(--focus); /* disco cian; el check calado se ve blanco sobre el fondo claro */
}

/* -------- Device / screenshot -------- */
.factura__device-wrap {
  position: relative;
  display: flex;
  justify-content: center;
}

.factura__glow {
  position: absolute;
  inset: -18% -6%;
  background: radial-gradient(
    circle at 50% 45%,
    color-mix(in srgb, var(--focus) 28%, transparent),
    transparent 66%
  );
  filter: blur(58px);
  z-index: 0;
}

.factura__screen {
  position: relative;
  z-index: 1;
  width: min(300px, 78vw);
  aspect-ratio: 1179 / 2556;
  object-fit: cover;
  display: block;
  border-radius: 13% / 6%;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 30px 60px rgba(15, 28, 30, 0.28);
  animation: factura-float 6s ease-in-out infinite;
}

@keyframes factura-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-14px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .factura__screen {
    animation: none;
  }
}

/* -------- Responsive -------- */
@media (max-width: 860px) {
  .factura__grid {
    grid-template-columns: 1fr;
    text-align: center;
    gap: var(--space-8);
  }

  .factura__title,
  .factura__lead {
    max-width: none;
    margin-inline: auto;
  }

  .factura__features {
    justify-items: center;
  }

  .factura__feature {
    justify-content: center;
  }
}
</style>
