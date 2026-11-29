import { mount, flushPromises } from '@vue/test-utils'
import { createHead } from '@unhead/vue/client'
import { createMemoryHistory, createRouter } from 'vue-router'
import type { Component } from 'vue'
import { routes } from '@/router'

/**
 * Mounts a component with the same router and head manager the app uses,
 * so RouterLink and usePageMeta work in tests.
 */
export async function mountWithApp(
  component: Component,
  { path = '/', props = {} }: { path?: string; props?: Record<string, unknown> } = {},
) {
  const router = createRouter({ history: createMemoryHistory(), routes })
  const head = createHead()

  await router.push(path)
  await router.isReady()

  const wrapper = mount(component, { props, global: { plugins: [router, head] } })
  await flushPromises()

  return { wrapper, router, head }
}
