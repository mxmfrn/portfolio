<script setup lang="ts">
import WorkCard from '@/components/WorkCard.vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { profile } from '@/content/profile'
import { work } from '@/content/work'

usePageMeta({ path: '/' })
</script>

<template>
  <section class="section intro" aria-labelledby="intro-title">
    <p class="intro__name muted">{{ profile.name }} · {{ profile.location }}</p>
    <h1 id="intro-title" class="intro__headline">{{ profile.headline }}</h1>
    <p class="intro__tagline">{{ profile.tagline }}</p>
    <p v-for="(paragraph, index) in profile.intro" :key="index">{{ paragraph }}</p>
  </section>

  <section id="work" class="section" aria-labelledby="work-title">
    <h2 id="work-title" class="section__title">Selected work</h2>
    <ul class="work-list">
      <li v-for="entry in work" :key="entry.slug">
        <WorkCard :entry="entry" />
      </li>
    </ul>
  </section>

  <section id="about" class="section" aria-labelledby="about-title">
    <h2 id="about-title" class="section__title">About</h2>
    <p v-for="(paragraph, index) in profile.about" :key="index">{{ paragraph }}</p>
  </section>

  <section id="contact" class="section" aria-labelledby="contact-title">
    <h2 id="contact-title" class="section__title">Contact</h2>
    <ul class="contact-list">
      <li>
        <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
      </li>
      <li v-for="link in profile.links" :key="link.href">
        <a :href="link.href">{{ link.label }}</a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.intro__name {
  font-size: var(--text-sm);
  margin-block-end: var(--space-2);
}

.intro__headline {
  font-size: var(--text-2xl);
  max-width: 20ch;
}

.intro__tagline {
  font-size: var(--text-lg);
  color: var(--color-text-muted);
  margin-block-end: var(--space-5);
}

.work-list {
  display: grid;
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

.contact-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-5);
  margin: 0;
  padding: 0;
  list-style: none;
}
</style>
