<script setup lang="ts">
import { RouterLink } from 'vue-router'
import WorkCard from '@/components/WorkCard.vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { profile } from '@/content/profile'
import { work } from '@/content/work'

usePageMeta({ path: '/' })

const sectionTitle = 'text-sm font-medium tracking-wide text-zinc-500 uppercase dark:text-zinc-400'
</script>

<template>
  <!-- Hero -->
  <section aria-labelledby="hero-title" class="mx-auto max-w-6xl px-4 pt-20 pb-24 sm:px-6 sm:pt-28">
    <p class="text-sm text-zinc-500 dark:text-zinc-400">
      {{ profile.name }} · {{ profile.location }}
    </p>
    <h1
      id="hero-title"
      class="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
    >
      {{ profile.headline }}
    </h1>
    <p class="mt-6 max-w-2xl text-lg text-pretty text-zinc-600 dark:text-zinc-400">
      {{ profile.intro }}
    </p>
    <div class="mt-10 flex flex-wrap gap-3">
      <RouterLink
        to="/#work"
        class="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        View work
      </RouterLink>
      <RouterLink
        to="/#contact"
        class="rounded-full px-5 py-2.5 text-sm font-medium ring-1 ring-zinc-300 transition-colors hover:bg-zinc-100 dark:ring-zinc-700 dark:hover:bg-zinc-900"
      >
        Get in touch
      </RouterLink>
    </div>
  </section>

  <!-- Selected work -->
  <section
    id="work"
    aria-labelledby="work-title"
    class="mx-auto max-w-6xl scroll-mt-20 px-4 pb-24 sm:px-6"
  >
    <h2 id="work-title" :class="sectionTitle">Selected work</h2>
    <ul class="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2">
      <li v-for="entry in work" :key="entry.slug">
        <WorkCard :entry="entry" />
      </li>
    </ul>
  </section>

  <!-- About -->
  <section
    id="about"
    aria-labelledby="about-title"
    class="scroll-mt-16 border-t border-zinc-200 dark:border-zinc-800"
  >
    <div class="mx-auto grid max-w-6xl gap-8 px-4 py-24 sm:px-6 md:grid-cols-[1fr_2fr]">
      <h2 id="about-title" :class="sectionTitle">About</h2>
      <div class="max-w-2xl space-y-5 text-zinc-700 dark:text-zinc-300">
        <p v-for="(paragraph, index) in profile.about" :key="index">{{ paragraph }}</p>
      </div>
    </div>
  </section>

  <!-- Contact -->
  <section
    id="contact"
    aria-labelledby="contact-title"
    class="scroll-mt-16 border-t border-zinc-200 dark:border-zinc-800"
  >
    <div class="mx-auto grid max-w-6xl gap-8 px-4 py-24 sm:px-6 md:grid-cols-[1fr_2fr]">
      <h2 id="contact-title" :class="sectionTitle">Contact</h2>
      <div>
        <a
          :href="`mailto:${profile.email}`"
          class="text-2xl font-semibold tracking-tight underline decoration-zinc-300 underline-offset-8 transition-colors hover:decoration-zinc-900 sm:text-3xl dark:decoration-zinc-700 dark:hover:decoration-white"
        >
          {{ profile.email }}
        </a>
        <ul class="mt-6 flex flex-wrap gap-6">
          <li v-for="link in profile.links" :key="link.href">
            <a
              :href="link.href"
              class="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
