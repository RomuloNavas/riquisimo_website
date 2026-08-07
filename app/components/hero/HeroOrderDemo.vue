<script setup lang="ts">
// Demo interactiva del hero: "Tomar pedido" → cae en la cocina (KDS), suma al
// total ganado y el gráfico de ganancias sube en vivo. Layout compacto:
// cocina a la izquierda, controles (dinero + gráfico + botón) al lado.

interface Dish {
  name: string
  emoji: string
  price: number
}

interface Order {
  id: number
  mesa: number
  items: { dish: Dish, qty: number }[]
  total: number
  status: 'nuevo' | 'listo'
}

const menu: Dish[] = [
  { name: 'Hamburguesa', emoji: '🍔', price: 6.5 },
  { name: 'Cola', emoji: '🥤', price: 1.5 },
  { name: 'Pincho mixto', emoji: '🍢', price: 5.0 },
  { name: 'Papas fritas', emoji: '🍟', price: 3.0 },
  { name: 'Ensalada', emoji: '🥗', price: 4.0 },
  { name: 'Costillas BBQ', emoji: '🍖', price: 8.5 },
  { name: 'Pizza', emoji: '🍕', price: 9.0 },
  { name: 'Cerveza', emoji: '🍺', price: 2.5 },
  { name: 'Jugo', emoji: '🧃', price: 2.0 },
  { name: 'Café', emoji: '☕', price: 1.75 },
  { name: 'Alitas', emoji: '🍗', price: 7.0 },
  { name: 'Helado', emoji: '🍨', price: 3.5 },
]

const orders = ref<Order[]>([])
const total = ref(0)
const revenue = ref(0)
const displayRevenue = ref(0)
const history = ref<number[]>([0, 0])
const MAX_TICKETS = 2
const MAX_POINTS = 26
let uid = 0
const timers: ReturnType<typeof setTimeout>[] = []
let raf = 0

function rand<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)] as T
}

function tweenTo(target: number) {
  cancelAnimationFrame(raf)
  const start = displayRevenue.value
  const t0 = performance.now()
  const dur = 550
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur)
    displayRevenue.value = start + (target - start) * (1 - (1 - k) ** 3)
    if (k < 1)
      raf = requestAnimationFrame(step)
  }
  raf = requestAnimationFrame(step)
}

function takeOrder() {
  const count = 1 + Math.floor(Math.random() * 3)
  const items: Order['items'] = []
  const used = new Set<string>()
  for (let i = 0; i < count; i++) {
    const dish = rand(menu)
    if (used.has(dish.name))
      continue
    used.add(dish.name)
    items.push({ dish, qty: 1 + Math.floor(Math.random() * 2) })
  }

  const orderTotal = items.reduce((s, it) => s + it.dish.price * it.qty, 0)
  const order: Order = {
    id: ++uid,
    mesa: 1 + Math.floor(Math.random() * 24),
    items,
    total: orderTotal,
    status: 'nuevo',
  }

  orders.value.unshift(order)
  if (orders.value.length > MAX_TICKETS)
    orders.value.pop()

  total.value++
  revenue.value += orderTotal
  tweenTo(revenue.value)

  history.value.push(revenue.value)
  if (history.value.length > MAX_POINTS)
    history.value.shift()

  timers.push(setTimeout(() => {
    const o = orders.value.find(x => x.id === order.id)
    if (o)
      o.status = 'listo'
  }, 2600))

  timers.push(setTimeout(() => {
    orders.value = orders.value.filter(x => x.id !== order.id)
  }, 5200))
}

const chart = computed(() => {
  const h = history.value
  const n = h.length
  const max = Math.max(...h, 1)
  const W = 100
  const H = 40
  const pad = 3
  const pts = h.map((v, i) => {
    const x = n < 2 ? 0 : (i / (n - 1)) * W
    const y = H - (v / max) * (H - pad)
    return [x, y] as const
  })
  const line = pts.map(p => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(' ')
  const area = `M0,${H} ${pts.map(p => `L${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(' ')} L${W},${H} Z`
  return { line, area }
})

onBeforeUnmount(() => {
  timers.forEach(clearTimeout)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <div class="demo">
    <div class="panel">
      <!-- Cocina (KDS) -->
      <div class="kds" aria-live="polite">
        <div class="kds__bar">
          <span class="kds__dot" />
          <span class="kds__label">Cocina · en vivo</span>
        </div>
        <div class="kds__screen">
          <TransitionGroup name="ticket" tag="div" class="kds__tickets">
            <article
              v-for="o in orders"
              :key="o.id"
              class="ticket"
              :class="{ 'ticket--listo': o.status === 'listo' }"
            >
              <header class="ticket__head">
                <span class="ticket__mesa">Mesa {{ o.mesa }}</span>
                <span class="ticket__state">{{ o.status === 'listo' ? '✓' : '···' }}</span>
              </header>
              <ul class="ticket__items">
                <li v-for="it in o.items" :key="it.dish.name" class="ticket__item">
                  <span class="ticket__emoji">{{ it.dish.emoji }}</span>
                  <span class="ticket__qty">{{ it.qty }}×</span>
                  <span class="ticket__name">{{ it.dish.name }}</span>
                </li>
              </ul>
              <footer class="ticket__foot">${{ o.total.toFixed(2) }}</footer>
            </article>
          </TransitionGroup>
          <p v-if="!orders.length" class="kds__empty">
            Toma un pedido y míralo caer en cocina →
          </p>
        </div>
      </div>

      <!-- Controles: dinero + gráfico + botón -->
      <div class="side">
        <div class="stats">
          <span class="stats__label">Ganado ahora</span>
          <span class="stats__value">${{ displayRevenue.toFixed(2) }}</span>
          <svg
            class="spark"
            viewBox="0 0 100 40"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#33c85a" stop-opacity="0.4" />
                <stop offset="1" stop-color="#33c85a" stop-opacity="0" />
              </linearGradient>
            </defs>
            <path :d="chart.area" fill="url(#sparkFill)" />
            <polyline
              :points="chart.line"
              fill="none"
              stroke="#33c85a"
              stroke-width="2"
              stroke-linejoin="round"
              stroke-linecap="round"
            />
          </svg>
          <span class="stats__orders">{{ total }} pedido{{ total === 1 ? '' : 's' }}</span>
        </div>

        <button class="take" type="button" @click="takeOrder">
          <span aria-hidden="true">🧑‍🍳</span> Tomar pedido
        </button>
      </div>
    </div>

    <p class="demo__hint">
      {{ total ? 'Sigue tomando pedidos — mira subir tus ganancias' : 'Pruébalo — así de rápido trabaja tu equipo' }}
    </p>
  </div>
</template>

<style scoped>
.demo {
  margin-top: var(--space-5, 2.5rem);
  width: min(600px, 94vw);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
}

.panel {
  display: flex;
  gap: 0.8rem;
  width: 100%;
  align-items: stretch;
}

/* -------- KDS -------- */
.kds {
  flex: 1 1 auto;
  min-width: 0;
  background: rgba(10, 12, 14, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 18px;
  backdrop-filter: blur(8px);
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
  display: flex;
  flex-direction: column;
}

.kds__bar {
  display: flex;
  align-items: center;
  gap: 0.5em;
  padding: 0.55rem 0.8rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.8);
}

.kds__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--brand);
  box-shadow: 0 0 10px var(--brand);
  animation: pulse 1.6s ease-in-out infinite;
}

.kds__label {
  font-weight: 600;
  color: #fff;
}

.kds__screen {
  position: relative;
  flex: 1;
  min-height: 168px;
  padding: 0.7rem;
  display: flex;
}

.kds__tickets {
  display: flex;
  gap: 0.6rem;
  width: 100%;
}

.kds__empty {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 1rem;
  text-align: center;
  color: rgba(255, 255, 255, 0.55);
  font-size: 0.9rem;
}

/* -------- Ticket -------- */
.ticket {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  background: #fff;
  color: #14141a;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
}

.ticket__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 0.55rem;
  background: var(--secondary);
  color: #fff;
  font-size: 0.76rem;
  transition: background 0.3s ease;
}

.ticket--listo .ticket__head {
  background: var(--brand);
}

.ticket__mesa {
  font-weight: 800;
}

.ticket__items {
  list-style: none;
  margin: 0;
  padding: 0.4rem 0.55rem;
  display: grid;
  gap: 0.25rem;
  flex: 1;
}

.ticket__item {
  display: flex;
  align-items: center;
  gap: 0.3em;
  font-size: 0.82rem;
}

.ticket__emoji {
  font-size: 1rem;
}

.ticket__qty {
  font-weight: 800;
  color: var(--brand-strong);
}

.ticket__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ticket__foot {
  padding: 0.25rem 0.55rem 0.45rem;
  font-weight: 800;
  color: var(--brand-strong);
  text-align: right;
  font-size: 0.82rem;
}

/* -------- Side (dinero + gráfico + botón) -------- */
.side {
  flex: 0 0 176px;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.stats {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.7rem 0.85rem;
  background: rgba(10, 12, 14, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  backdrop-filter: blur(8px);
  text-align: left;
}

.stats__label {
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: rgba(255, 255, 255, 0.6);
}

.stats__value {
  font-family: var(--font-display);
  font-size: 2rem;
  line-height: 1;
  color: var(--brand);
  font-variant-numeric: tabular-nums;
}

.spark {
  width: 100%;
  height: 44px;
  margin-top: 0.3rem;
  display: block;
}

.stats__orders {
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.6);
}

/* -------- Botón -------- */
.take {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4em;
  width: 100%;
  background: var(--brand);
  color: #05130a;
  font-weight: 800;
  font-size: 0.98rem;
  padding: 0.85em 1em;
  border: none;
  border-radius: 14px;
  cursor: pointer;
  box-shadow: 0 12px 26px color-mix(in srgb, var(--brand) 38%, transparent);
  transition: transform 0.15s ease, filter 0.2s ease;
}

.take:hover {
  transform: translateY(-2px);
  filter: brightness(1.05);
}

.take:active {
  transform: translateY(0) scale(0.98);
}

.demo__hint {
  margin: 0;
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.7);
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}

/* -------- Transiciones de tickets -------- */
.ticket-enter-active {
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease;
}

.ticket-leave-active {
  transition: transform 0.4s ease, opacity 0.4s ease;
  position: absolute;
}

.ticket-enter-from {
  transform: translateY(-20px) scale(0.9);
  opacity: 0;
}

.ticket-leave-to {
  transform: translateY(16px) scale(0.92);
  opacity: 0;
}

.ticket-move {
  transition: transform 0.4s ease;
}

@media (max-width: 560px) {
  .panel {
    flex-direction: column;
  }

  .side {
    flex: none;
    flex-direction: row;
    align-items: stretch;
  }

  .stats {
    flex: 1;
  }

  .take {
    width: auto;
    flex: 0 0 auto;
    align-self: stretch;
  }
}

@media (prefers-reduced-motion: reduce) {
  .kds__dot {
    animation: none;
  }
}
</style>
