import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { useHead, useSeoMeta } from '@unhead/vue'
import { site } from '@/content/site'

export interface PageMeta {
  /** Page title. Omit on Home to use the site title. */
  title?: string
  description?: string
  /** Path of the page, e.g. "/work/this-portfolio". */
  path: string
}

/**
 * Sets the <title>, description, canonical URL and Open Graph tags for a page.
 * Because pages are prerendered, these end up in the static HTML, which is
 * what link previews (LinkedIn, Slack, email) and search engines read.
 * Accepts a getter so the tags follow route changes (e.g. /work/a → /work/b).
 */
export function usePageMeta(meta: MaybeRefOrGetter<PageMeta>) {
  const resolved = computed(() => {
    const { title, description = site.description, path } = toValue(meta)
    return {
      title: title ? `${title} | ${site.title}` : site.title,
      description,
      url: `${site.url}${path === '/' ? '' : path}`,
    }
  })

  useHead({
    title: computed(() => resolved.value.title),
    link: [{ rel: 'canonical', href: computed(() => resolved.value.url) }],
  })

  useSeoMeta({
    description: computed(() => resolved.value.description),
    ogTitle: computed(() => resolved.value.title),
    ogDescription: computed(() => resolved.value.description),
    ogUrl: computed(() => resolved.value.url),
    ogType: 'website',
    twitterCard: 'summary',
  })
}
