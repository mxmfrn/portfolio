<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { profile } from '@/content/profile'
import { site } from '@/content/site'
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header">
    <div class="container site-header__inner">
      <RouterLink to="/" class="site-header__name">{{ profile.name }}</RouterLink>
      <nav aria-label="Main">
        <ul class="site-nav">
          <li><RouterLink to="/#work">Work</RouterLink></li>
          <li><RouterLink to="/#about">About</RouterLink></li>
          <li><RouterLink to="/#contact">Contact</RouterLink></li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="main" class="container" tabindex="-1">
    <RouterView />
  </main>

  <footer class="site-footer">
    <div class="container site-footer__inner">
      <p>© {{ new Date().getFullYear() }} {{ profile.name }}</p>
      <a :href="site.repo">Source on GitHub</a>
    </div>
  </footer>
</template>

<style scoped>
.skip-link {
  position: absolute;
  left: var(--space-4);
  top: -100%;
  padding: var(--space-2) var(--space-3);
  background: var(--color-text);
  color: var(--color-bg);
  z-index: 10;
}

.skip-link:focus {
  top: var(--space-4);
}

.site-header {
  border-bottom: 1px solid var(--color-border);
}

.site-header__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding-block: var(--space-4);
}

.site-header__name {
  font-weight: 600;
  color: var(--color-text);
  text-decoration: none;
}

.site-nav {
  display: flex;
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

.site-nav a {
  color: var(--color-text-muted);
  text-decoration: none;
}

.site-nav a:hover {
  color: var(--color-text);
}

main {
  padding-block: var(--space-6);
}

main:focus {
  outline: none;
}

.site-footer {
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}

.site-footer__inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-3);
  padding-block: var(--space-4);
}

.site-footer p {
  margin: 0;
}
</style>
