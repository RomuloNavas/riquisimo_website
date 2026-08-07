<script setup lang="ts">
// Sección de testimonios / reseñas — dos filas con marquee horizontal.
// Contenido de ejemplo (editable).

interface Review {
  name: string
  business: string
  text: string
  accent: string
}

const reviews: Review[] = [
  { name: 'Andrés Dávalos', business: 'Parrilla El Fogón', accent: 'var(--brand)', text: 'Mis meseros toman la comanda desde el celular y la cocina la recibe al instante. Cero pedidos perdidos y todo más rápido.' },
  { name: 'Fernanda Escobar', business: 'Café de la Esquina', accent: 'var(--secondary)', text: 'La facturación con el SRI dejó de ser un dolor de cabeza. Emito y envío el comprobante en segundos, sin salir de la app.' },
  { name: 'Lucía Constante', business: 'Sushi Kaia', accent: 'var(--focus)', text: 'Ver las estadísticas cada semana me ayudó a saber qué platos empujar. Subí mis ventas sin adivinar nada.' },
  { name: 'Diana Escobar', business: 'Heladería Nieve', accent: 'var(--error)', text: 'Lo mejor: sin licencias por dispositivo. Sumé tablets para toda mi gente sin pagar de más. Facilísimo de usar.' },
  { name: 'Génesis Navas', business: 'Silvestre Steak House', accent: '#7c5cff', text: 'La pantalla de cocina cambió todo. Mi equipo ve los tiempos y la sala sabe cuándo está listo sin gritar entre mesas.' },
  { name: 'Mateo Herrera', business: 'Burger Lab', accent: 'var(--gold)', text: 'Configuré menú, mesas e impresoras en una tarde. En serio: el poder del restaurante en la palma de la mano.' },
  { name: 'Valentina Ríos', business: 'La Picantería', accent: 'var(--brand)', text: 'El soporte y lo intuitivo que es me enamoraron. Mis clientes ni notan la transición, todo fluye más bonito.' },
  { name: 'Sebastián Paredes', business: 'Pizzería Napoli', accent: 'var(--focus)', text: 'Controlo ventas, cocina y facturas desde un solo lugar. Riquisimo me devolvió tiempo para atender a la gente.' },
]

const row1 = reviews.slice(0, 4)
const row2 = reviews.slice(4)

function initials(name: string): string {
  return name.split(' ').slice(0, 2).map(p => p[0]).join('').toUpperCase()
}
</script>

<template>
  <section
    id="testimonios"
    class="stack testi"
    data-stack-section
    aria-labelledby="testi-title"
  >
    <div class="stack__inner" data-stack-inner>
      <div class="testi__bg" aria-hidden="true" />

      <div class="testi__content">
        <header class="testi__head container">
          <p class="testi__eyebrow">Testimonios</p>
          <h2 id="testi-title" class="testi__title">
            Historias que nos <span class="testi__hl">encantan.</span>
          </h2>
        </header>

        <!-- Fila 1: hacia la izquierda -->
        <div class="row">
          <div class="track track--left">
            <article
              v-for="(r, i) in [...row1, ...row1]"
              :key="`a-${i}`"
              class="card"
              :aria-hidden="i >= row1.length ? 'true' : undefined"
            >
              <div class="card__stars" aria-label="5 de 5 estrellas">
                <span v-for="n in 5" :key="n">★</span>
              </div>
              <p class="card__text">“{{ r.text }}”</p>
              <div class="card__author">
                <span class="card__avatar" :style="{ background: r.accent }">{{ initials(r.name) }}</span>
                <span class="card__meta">
                  <span class="card__name">{{ r.name }}</span>
                  <span class="card__business">{{ r.business }}</span>
                </span>
              </div>
            </article>
          </div>
        </div>

        <!-- Fila 2: hacia la derecha -->
        <div class="row">
          <div class="track track--right">
            <article
              v-for="(r, i) in [...row2, ...row2]"
              :key="`b-${i}`"
              class="card"
              :aria-hidden="i >= row2.length ? 'true' : undefined"
            >
              <div class="card__stars" aria-label="5 de 5 estrellas">
                <span v-for="n in 5" :key="n">★</span>
              </div>
              <p class="card__text">“{{ r.text }}”</p>
              <div class="card__author">
                <span class="card__avatar" :style="{ background: r.accent }">{{ initials(r.name) }}</span>
                <span class="card__meta">
                  <span class="card__name">{{ r.name }}</span>
                  <span class="card__business">{{ r.business }}</span>
                </span>
              </div>
            </article>
          </div>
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
  background: linear-gradient(180deg, #ffffff 0%, #ffffff 30%, #f8f1e7 100%);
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

.testi__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  background:
    radial-gradient(45% 40% at 12% 8%, rgba(51, 200, 90, 0.07), transparent 70%),
    radial-gradient(45% 40% at 88% 92%, rgba(34, 210, 229, 0.06), transparent 70%);
}

.testi__content {
  position: relative;
  z-index: 2;
  width: 100%;
  padding-block: var(--space-12);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  overflow: hidden;
}

/* -------- Encabezado -------- */
.testi__head {
  text-align: center;
  margin-bottom: var(--space-4);
}

.testi__eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.22em;
  font-size: var(--fs-eyebrow);
  font-weight: 700;
  color: var(--brand);
  margin-bottom: var(--space-3);
}

.testi__title {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  font-weight: 400;
  line-height: 0.96;
  letter-spacing: 0.01em;
}

.testi__hl {
  background: linear-gradient(100deg, var(--brand-strong) 0%, #12a58f 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* -------- Marquee -------- */
.row {
  overflow: hidden;
  /* difumina los bordes izquierdo/derecho */
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}

.track {
  display: flex;
  gap: var(--space-3);
  width: max-content;
  will-change: transform;
}

.track--left {
  animation: marquee-left 42s linear infinite;
}

.track--right {
  animation: marquee-right 42s linear infinite;
}

.row:hover .track {
  animation-play-state: paused;
}

@keyframes marquee-left {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@keyframes marquee-right {
  from { transform: translateX(-50%); }
  to { transform: translateX(0); }
}

/* -------- Tarjeta -------- */
.card {
  flex: none;
  width: 340px;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: #ffffff;
  border: 1px solid var(--card-border-light);
  border-radius: var(--radius-card);
  padding: var(--space-4);
  box-shadow: 0 12px 30px rgba(20, 25, 25, 0.07);
}

.card__stars {
  color: var(--gold);
  font-size: 0.95rem;
  letter-spacing: 0.1em;
}

.card__text {
  margin: 0;
  color: #2a2a30;
  line-height: 1.5;
  font-size: 0.98rem;
}

.card__author {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-top: auto;
}

.card__avatar {
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #05130a;
  font-weight: 800;
  font-size: 0.9rem;
}

.card__meta {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.card__name {
  font-weight: 700;
}

.card__business {
  font-size: 0.85rem;
  color: var(--text-on-light-muted);
}

@media (max-width: 560px) {
  .card {
    width: 82vw;
  }
}

@media (prefers-reduced-motion: reduce) {
  .track--left,
  .track--right {
    animation: none;
  }
}
</style>
