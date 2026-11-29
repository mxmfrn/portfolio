<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { profile } from '@/content/profile'
import { site } from '@/content/site'

const nav = [
  { label: 'Work', to: '/#work' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/#contact' },
]
</script>

<template>
  <div
    class="flex min-h-screen flex-col bg-white text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100"
  >
    <a
      href="#main"
      class="sr-only z-50 rounded-md bg-zinc-900 px-3 py-2 text-white focus:not-sr-only focus:absolute focus:top-4 focus:left-4 dark:bg-white dark:text-zinc-900"
    >
      Skip to content
    </a>

    <header
      class="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/80 backdrop-blur dark:border-zinc-800/80 dark:bg-zinc-950/80"
    >
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <RouterLink to="/" class="font-semibold tracking-tight">{{ profile.name }}</RouterLink>
        <nav aria-label="Main">
          <ul class="flex gap-5 text-sm sm:gap-8">
            <li v-for="item in nav" :key="item.to">
              <RouterLink
                :to="item.to"
                class="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>

    <main id="main" tabindex="-1" class="flex-1 focus:outline-none">
      <RouterView />
    </main>

    <footer class="border-t border-zinc-200 dark:border-zinc-800">
      <div
        class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-zinc-500 sm:px-6 dark:text-zinc-400"
      >
        <p>© {{ new Date().getFullYear() }} {{ profile.name }}</p>
        <a :href="site.repo" class="hover:text-zinc-900 dark:hover:text-white">Source on GitHub</a>
      </div>
    </footer>
  </div>
</template>
