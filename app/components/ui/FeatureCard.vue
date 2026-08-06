<script setup lang="ts">
import type { FeatureCardData } from '../../types/section'

defineProps<{
  card: FeatureCardData
}>()
</script>

<template>
  <article class="card">
    <div v-if="card.icon" class="card__icon" aria-hidden="true">
      {{ card.icon }}
    </div>
    <h3 class="card__title">{{ card.title }}</h3>
    <p class="card__desc">{{ card.description }}</p>
  </article>
</template>

<style scoped>
.card {
  background: var(--card-bg, var(--card-on-dark));
  border: 1px solid var(--card-border, var(--card-border-dark));
  border-radius: var(--radius-card);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  min-height: 200px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card);
}

.card__icon {
  font-size: 2rem;
  line-height: 1;
}

.card__title {
  font-size: var(--fs-h3);
  font-weight: 600;
}

.card__desc {
  color: var(--card-text-muted, var(--text-on-dark-muted));
  font-size: 0.98rem;
}
</style>
