<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import MediaFrame from '@/components/MediaFrame.vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { findWork, nextWork } from '@/content/work'
import NotFoundView from './NotFoundView.vue'

const props = defineProps<{ slug: string }>()

const entry = computed(() => findWork(props.slug))
const next = computed(() => nextWork(props.slug))

usePageMeta(() =>
  entry.value
    ? {
        title: entry.value.title,
        description: entry.value.summary,
        path: `/work/${entry.value.slug}`,
      }
    : { title: 'Page not found', path: `/work/${props.slug}` },
)

const label = 'text-sm text-zinc-500 dark:text-zinc-400'
</script>

<template>
  <article v-if="entry">
    <!-- Header -->
    <header class="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
      <RouterLink
        to="/#work"
        class="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
      >
        ← All work
      </RouterLink>
      <h1 class="mt-8 max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {{ entry.title }}
      </h1>
      <p class="mt-5 max-w-2xl text-lg text-pretty text-zinc-600 dark:text-zinc-400">
        {{ entry.summary }}
      </p>

      <dl
        class="mt-10 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-6 sm:grid-cols-4 dark:border-zinc-800"
      >
        <div>
          <dt :class="label">Client</dt>
          <dd class="mt-1">{{ entry.client }}</dd>
        </div>
        <div>
          <dt :class="label">Role</dt>
          <dd class="mt-1">{{ entry.role }}</dd>
        </div>
        <div>
          <dt :class="label">Year</dt>
          <dd class="mt-1">{{ entry.year }}</dd>
        </div>
        <div>
          <dt :class="label">Stack</dt>
          <dd class="mt-1">{{ entry.stack.join(', ') }}</dd>
        </div>
      </dl>
    </header>

    <!-- Cover -->
    <div class="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
      <MediaFrame :media="entry.cover" aspect="wide" />
    </div>

    <!-- Highlights -->
    <section
      v-if="entry.highlights.length"
      aria-label="Highlights"
      class="mx-auto mt-16 max-w-6xl px-4 sm:px-6"
    >
      <ul class="grid gap-8 sm:grid-cols-3">
        <li
          v-for="highlight in entry.highlights"
          :key="highlight.label"
          class="border-l-2 border-zinc-900 pl-4 dark:border-white"
        >
          <p class="text-3xl font-semibold tracking-tight">{{ highlight.value }}</p>
          <p class="mt-1 text-zinc-600 dark:text-zinc-400">{{ highlight.label }}</p>
        </li>
      </ul>
    </section>

    <!-- Story -->
    <div class="mx-auto mt-20 max-w-6xl space-y-16 px-4 sm:px-6">
      <section
        v-for="section in entry.sections"
        :key="section.heading"
        class="grid gap-4 md:grid-cols-[1fr_2fr] md:gap-8"
      >
        <h2 class="text-xl font-semibold tracking-tight">{{ section.heading }}</h2>
        <div class="max-w-2xl space-y-5 text-zinc-700 dark:text-zinc-300">
          <p v-for="(paragraph, index) in section.body" :key="index">{{ paragraph }}</p>
        </div>
      </section>
    </div>

    <!-- Gallery -->
    <section
      v-if="entry.gallery.length"
      aria-label="Gallery"
      class="mx-auto mt-20 max-w-6xl px-4 sm:px-6"
    >
      <ul class="grid gap-6 sm:grid-cols-2">
        <li
          v-for="(media, index) in entry.gallery"
          :key="index"
          :class="{ 'sm:col-span-2': index === 0 }"
        >
          <MediaFrame :media="media" />
        </li>
      </ul>
    </section>

    <!-- Links -->
    <div v-if="entry.links.length" class="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
      <ul class="flex flex-wrap gap-3">
        <li v-for="link in entry.links" :key="link.href">
          <a
            :href="link.href"
            class="inline-flex rounded-full px-4 py-2 text-sm font-medium ring-1 ring-zinc-300 transition-colors hover:bg-zinc-100 dark:ring-zinc-700 dark:hover:bg-zinc-900"
          >
            {{ link.label }} ↗
          </a>
        </li>
      </ul>
    </div>

    <!-- Next project -->
    <nav
      v-if="next"
      aria-label="Next project"
      class="mt-24 border-t border-zinc-200 dark:border-zinc-800"
    >
      <RouterLink
        :to="`/work/${next.slug}`"
        class="group mx-auto block max-w-6xl px-4 py-16 sm:px-6"
      >
        <span :class="label">Next project</span>
        <span
          class="mt-2 block text-3xl font-semibold tracking-tight transition-transform group-hover:translate-x-1 motion-reduce:transition-none sm:text-4xl"
        >
          {{ next.title }} →
        </span>
      </RouterLink>
    </nav>
  </article>

  <NotFoundView v-else />
</template>
