<script setup lang="ts">
// Indicador de secciones (paginación de scroll) en el lado derecho.
// Marca la sección activa y permite saltar a cada una.

interface DotSection {
  id: string
  label: string
}

const props = defineProps<{
  sections: DotSection[]
}>()

const active = ref(0)
let els: HTMLElement[] = []

// Posición en el documento (ignora el desplazamiento sticky, usa el flujo normal).
function docTop(el: HTMLElement): number {
  let y = 0
  let node: HTMLElement | null = el
  while (node) {
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return y
}

function onScroll() {
  const mid = window.scrollY + window.innerHeight * 0.5
  let idx = 0
  els.forEach((el, i) => {
    if (el && docTop(el) <= mid) idx = i
  })
  active.value = idx
}

function go(i: number) {
  els[i]?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => {
  els = props.sections
    .map(s => document.getElementById(s.id))
    .filter((el): el is HTMLElement => !!el)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<template>
  <nav class="dots" aria-label="Secciones">
    <button
      v-for="(s, i) in sections"
      :key="s.id"
      class="dots__item"
      :class="{ 'is-active': i === active }"
      :aria-current="i === active ? 'true' : undefined"
      :aria-label="s.label"
      type="button"
      @click="go(i)"
    >
      <span class="dots__dot" />
      <span class="dots__label">{{ s.label }}</span>
    </button>
  </nav>
</template>

<style scoped>
.dots {
  position: fixed;
  left: clamp(0.75rem, 2vw, 1.75rem);
  top: 50%;
  transform: translateY(-50%);
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.dots__item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.6rem;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
}

.dots__dot {
  width: 9px;
  height: 9px;
  border-radius: var(--radius-pill);
  background: rgba(150, 150, 150, 0.55);
  transition: all 0.3s ease;
}

.dots__item:hover .dots__dot {
  background: rgba(150, 150, 150, 0.9);
}

.dots__item.is-active .dots__dot {
  height: 26px;
  background: var(--brand);
  box-shadow: 0 0 12px color-mix(in srgb, var(--brand) 60%, transparent);
}

/* Etiqueta: aparece al pasar el cursor */
.dots__label {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-on-dark);
  background: rgba(0, 0, 0, 0.7);
  padding: 0.25em 0.6em;
  border-radius: var(--radius-pill);
  white-space: nowrap;
  opacity: 0;
  transform: translateX(-6px);
  transition: opacity 0.2s ease, transform 0.2s ease;
  pointer-events: none;
}

.dots__item:hover .dots__label {
  opacity: 1;
  transform: translateX(0);
}

@media (max-width: 640px) {
  .dots {
    display: none;
  }
}
</style>
