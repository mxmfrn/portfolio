<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { usePageMeta } from '@/composables/usePageMeta'
import { findWork } from '@/content/work'
import NotFoundView from './NotFoundView.vue'

const props = defineProps<{ slug: string }>()

const entry = computed(() => findWork(props.slug))

usePageMeta(() =>
  entry.value
    ? {
        title: entry.value.title,
        description: entry.value.summary,
        path: `/work/${entry.value.slug}`,
      }
    : { title: 'Page not found', path: `/work/${props.slug}` },
)
</script>

<template>
  <article v-if="entry" class="work">
    <p class="work__back">
      <RouterLink to="/#work">← All work</RouterLink>
    </p>

    <header class="work__header">
      <h1>{{ entry.title }}</h1>
      <p class="work__summary">{{ entry.summary }}</p>

      <dl class="work__facts">
        <div>
          <dt>Year</dt>
          <dd>{{ entry.year }}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{{ entry.role }}</dd>
        </div>
      </dl>

      <ul class="tag-list" aria-label="Stack">
        <li v-for="item in entry.stack" :key="item">{{ item }}</li>
      </ul>
    </header>

    <section v-for="section in entry.sections" :key="section.heading" class="work__section">
      <h2>{{ section.heading }}</h2>
      <p v-for="(paragraph, index) in section.body" :key="index">{{ paragraph }}</p>
    </section>

    <ul v-if="entry.links.length" class="work__links">
      <li v-for="link in entry.links" :key="link.href">
        <a :href="link.href">{{ link.label }}</a>
      </li>
    </ul>
  </article>

  <NotFoundView v-else />
</template>

<style scoped>
.work__back {
  font-size: var(--text-sm);
  margin-block-end: var(--space-5);
}

.work__header {
  margin-block-end: var(--space-6);
}

.work__header h1 {
  font-size: var(--text-xl);
}

.work__summary {
  font-size: var(--text-lg);
  color: var(--color-text-muted);
}

.work__facts {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-5);
  margin: 0 0 var(--space-4);
}

.work__facts dt {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.work__facts dd {
  margin: 0;
}

.work__section {
  margin-block-end: var(--space-6);
}

.work__section h2 {
  font-size: var(--text-lg);
}

.work__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-5);
  margin: 0;
  padding: 0;
  list-style: none;
}
</style>
