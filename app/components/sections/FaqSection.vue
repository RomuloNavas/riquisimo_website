<script setup lang="ts">
// Sección de Preguntas Frecuentes (acordeón accesible con <details>).
// Contenido editable — ajusta según la info real de Riquisimo.

const faqs = [
  {
    q: '¿Necesito licencias o equipos especiales?',
    a: 'No. Cualquier móvil o tablet se convierte en comandero. No pagas licencias por dispositivo: suma los equipos que necesites sin costo extra por cada uno.',
  },
  {
    q: '¿La factura electrónica está enlazada al SRI?',
    a: 'Sí. Emites comprobantes autorizados desde la app y se envían al SRI en segundos, con el estado de cada factura en tiempo real y envío por email a tus clientes.',
  },
  {
    q: '¿La cocina recibe los pedidos automáticamente?',
    a: 'Sí. Cada comanda llega al KDS (pantalla de cocina) en tiempo real, tu equipo cambia el estado y la sala recibe el aviso de «listo» sin cruzar palabra.',
  },
  {
    q: '¿Puedo ver el rendimiento de mi negocio?',
    a: 'Sí. En estadísticas ves ingresos, platos más vendidos, el rendimiento de tu equipo y tus mejores clientes, con comparativas por semana y por mes.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Armamos un plan a la medida de tu negocio. Habla con un asesor y te damos el precio según tu operación.',
  },
  {
    q: '¿Puedo verlo funcionando antes de decidir?',
    a: 'Claro. Escríbenos y te mostramos Riquisimo en acción con una demo enfocada en tu tipo de negocio.',
  },
]
</script>

<template>
  <section
    id="faq"
    class="stack faq"
    data-stack-section
    aria-labelledby="faq-title"
  >
    <div class="stack__inner" data-stack-inner>
      <div class="faq__bg" aria-hidden="true" />

      <div class="container faq__content">
        <header class="faq__head">
          <p class="faq__eyebrow">Preguntas frecuentes</p>
          <h2 id="faq-title" class="faq__title">
            Resolvemos tus <span class="faq__hl">dudas.</span>
          </h2>
        </header>

        <ul class="faq__list">
          <li v-for="item in faqs" :key="item.q" class="faq__item">
            <details class="faq__details">
              <summary class="faq__q">
                <span>{{ item.q }}</span>
                <span class="faq__icon" aria-hidden="true" />
              </summary>
              <p class="faq__a">{{ item.a }}</p>
            </details>
          </li>
        </ul>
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
  background: var(--surface-cream);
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

.faq__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  background:
    radial-gradient(50% 45% at 50% 6%, rgba(51, 200, 90, 0.08), transparent 70%),
    var(--surface-cream);
}

.faq__content {
  position: relative;
  z-index: 2;
  padding-block: var(--space-12);
  width: 100%;
  max-width: 820px;
}

/* -------- Encabezado -------- */
.faq__head {
  text-align: center;
  margin-bottom: var(--space-8);
}

.faq__eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.22em;
  font-size: var(--fs-eyebrow);
  font-weight: 700;
  color: var(--brand);
  margin-bottom: var(--space-3);
}

.faq__title {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  font-weight: 400;
  line-height: 0.96;
  letter-spacing: 0.01em;
}

.faq__hl {
  background: linear-gradient(100deg, var(--brand-strong) 0%, #12a58f 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* -------- Lista / acordeón -------- */
.faq__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: var(--space-2);
}

.faq__details {
  background: #ffffff;
  border: 1px solid var(--card-border-light);
  border-radius: var(--radius-card);
  padding: 0 var(--space-4);
  transition: border-color 0.2s ease;
}

.faq__details[open] {
  border-color: color-mix(in srgb, var(--brand) 45%, transparent);
}

.faq__q {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-3) 0;
  cursor: pointer;
  list-style: none;
  font-weight: 600;
  font-size: 1.08rem;
}

.faq__q::-webkit-details-marker {
  display: none;
}

.faq__icon {
  position: relative;
  flex: none;
  width: 20px;
  height: 20px;
}

.faq__icon::before,
.faq__icon::after {
  content: '';
  position: absolute;
  background: var(--brand);
  border-radius: 2px;
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.faq__icon::before {
  top: 9px;
  left: 2px;
  width: 16px;
  height: 2px;
}

.faq__icon::after {
  top: 2px;
  left: 9px;
  width: 2px;
  height: 16px;
}

.faq__details[open] .faq__icon::after {
  transform: rotate(90deg);
  opacity: 0;
}

.faq__a {
  margin: 0;
  padding: 0 0 var(--space-3);
  color: var(--text-on-light-muted);
  line-height: 1.55;
  max-width: 66ch;
}

@media (prefers-reduced-motion: reduce) {
  .faq__icon::before,
  .faq__icon::after {
    transition: none;
  }
}
</style>
