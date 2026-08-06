<script setup lang="ts">
import type { StackSectionData } from '../../types/section'
import FeatureCard from '../ui/FeatureCard.vue'

defineProps<{
  section: StackSectionData
}>()
</script>

<template>
  <section
    :id="section.id"
    class="stack"
    :class="`stack--${section.theme}`"
    data-stack-section
    :aria-labelledby="`${section.id}-title`"
  >
    <!-- Inner wrapper is what GSAP scales/moves while the outer element stays sticky -->
    <div class="stack__inner" data-stack-inner>
      <div class="stack__content container">
        <header class="stack__head">
          <p v-if="section.eyebrow" class="stack__eyebrow">
            {{ section.eyebrow }}
          </p>
          <h2 :id="`${section.id}-title`" class="stack__title">
            {{ section.title }}
          </h2>
        </header>

        <div class="stack__grid">
          <FeatureCard
            v-for="card in section.cards"
            :key="card.id"
            :card="card"
          />
        </div>
      </div>

      <!-- Dimming overlay driven by the scroll timeline -->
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
}

.stack__content {
  padding-block: var(--space-12);
  width: 100%;
}

.stack__head {
  text-align: center;
  margin-bottom: var(--space-8);
}

.stack__eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: var(--fs-eyebrow);
  color: var(--brand);
  margin-bottom: var(--space-2);
}

.stack__title {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  font-weight: 400;
  line-height: 0.96;
  letter-spacing: 0.01em;
}

.stack__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--space-3);
}

.stack__overlay {
  position: absolute;
  inset: 0;
  background: #000;
  opacity: 0;
  pointer-events: none;
}

/* -------- Themes -------- */
.stack--dark .stack__inner {
  background: var(--surface-dark);
  color: var(--text-on-dark);
  --card-bg: var(--card-on-dark);
  --card-border: var(--card-border-dark);
  --card-text-muted: var(--text-on-dark-muted);
}

.stack--light .stack__inner {
  background: var(--surface-light);
  color: var(--text-on-light);
  --card-bg: var(--card-on-light);
  --card-border: var(--card-border-light);
  --card-text-muted: var(--text-on-light-muted);
}

.stack--cream .stack__inner {
  background: var(--surface-cream);
  color: var(--text-on-light);
  --card-bg: #ffffff;
  --card-border: var(--card-border-light);
  --card-text-muted: var(--text-on-light-muted);
}
</style>
