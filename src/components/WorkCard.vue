<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { WorkEntry } from '@/content/types'

defineProps<{ entry: WorkEntry }>()
</script>

<template>
  <article class="work-card">
    <h3 class="work-card__title">
      <RouterLink :to="`/work/${entry.slug}`">{{ entry.title }}</RouterLink>
    </h3>
    <p class="work-card__meta muted">{{ entry.year }} · {{ entry.role }}</p>
    <p class="work-card__summary">{{ entry.summary }}</p>
  </article>
</template>

<style scoped>
.work-card {
  position: relative;
  padding: var(--space-5);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
}

.work-card__title {
  font-size: var(--text-lg);
  margin-block-end: var(--space-1);
}

.work-card__title a {
  color: var(--color-text);
  text-decoration: none;
}

/* Makes the whole card clickable while keeping a single link for screen readers. */
.work-card__title a::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--radius);
}

.work-card:hover {
  border-color: var(--color-text-muted);
}

.work-card__meta {
  font-size: var(--text-sm);
  margin-block-end: var(--space-3);
}

.work-card__summary {
  margin: 0;
}
</style>
