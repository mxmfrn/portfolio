<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { RouterLink } from 'vue-router'
import { site } from '@/content/site'

useHead({
  title: `Page not found | ${site.title}`,
  meta: [{ name: 'robots', content: 'noindex' }],
})
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-32 sm:px-6">
    <h1 class="text-4xl font-semibold tracking-tight">Page not found</h1>
    <p class="mt-4 text-zinc-600 dark:text-zinc-400">This page doesn’t exist, or it has moved.</p>
    <RouterLink to="/" class="mt-8 inline-block underline underline-offset-4">
      Back to the home page
    </RouterLink>
  </section>
</template>
