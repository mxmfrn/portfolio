<script setup lang="ts">
import type { Media } from '@/content/types'

withDefaults(defineProps<{ media: Media; aspect?: 'video' | 'square' | 'wide' }>(), {
  aspect: 'video',
})

const aspectClass = {
  video: 'aspect-video',
  square: 'aspect-square',
  wide: 'aspect-[21/9]',
}
</script>

<template>
  <div
    :class="[
      aspectClass[aspect],
      'overflow-hidden rounded-xl bg-zinc-100 ring-1 ring-zinc-900/5 dark:bg-zinc-900 dark:ring-white/10',
    ]"
  >
    <img
      v-if="media.src"
      :src="media.src"
      :alt="media.alt"
      loading="lazy"
      class="size-full object-cover"
    />
    <!-- Placeholder until a real image is added to the content. -->
    <div
      v-else
      role="img"
      :aria-label="media.alt"
      class="flex size-full items-center justify-center bg-linear-to-br from-zinc-100 to-zinc-200 text-xs tracking-wide text-zinc-400 uppercase dark:from-zinc-900 dark:to-zinc-800 dark:text-zinc-600"
    >
      Image
    </div>
  </div>
</template>
