import { describe, expect, it } from 'vitest'
import WorkView from '../WorkView.vue'
import { work } from '@/content/work'
import { mountWithApp } from '@/__tests__/mountWithApp'

describe('WorkView', () => {
  it('renders the entry for the slug', async () => {
    const entry = work[0]!
    const { wrapper } = await mountWithApp(WorkView, {
      path: `/work/${entry.slug}`,
      props: { slug: entry.slug },
    })

    expect(wrapper.get('h1').text()).toBe(entry.title)
    const headings = wrapper.findAll('h2').map((heading) => heading.text())
    expect(headings).toEqual(entry.sections.map((section) => section.heading))
  })

  it('shows "Page not found" for an unknown slug', async () => {
    const { wrapper } = await mountWithApp(WorkView, {
      path: '/work/does-not-exist',
      props: { slug: 'does-not-exist' },
    })

    expect(wrapper.get('h1').text()).toBe('Page not found')
  })
})
