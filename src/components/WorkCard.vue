<script setup lang="ts">
import { RouterLink } from 'vue-router'
import MediaFrame from './MediaFrame.vue'
import type { WorkEntry } from '@/content/types'

defineProps<{ entry: WorkEntry }>()
</script>

<template>
  <article class="group relative flex flex-col gap-4">
    <MediaFrame
      :media="entry.cover"
      class="transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lg motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
    />
    <div>
      <p class="text-sm text-zinc-500 dark:text-zinc-400">{{ entry.client }} · {{ entry.year }}</p>
      <h3 class="mt-1 text-lg font-semibold tracking-tight">
        <RouterLink :to="`/work/${entry.slug}`" class="after:absolute after:inset-0">
          {{ entry.title }}
        </RouterLink>
      </h3>
      <p class="mt-1 text-zinc-600 dark:text-zinc-400">{{ entry.summary }}</p>
      <ul class="mt-3 flex flex-wrap gap-2" aria-label="Stack">
        <li
          v-for="item in entry.stack"
          :key="item"
          class="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
        >
          {{ item }}
        </li>
      </ul>
    </div>
  </article>
</template>
