import { describe, expect, it } from 'vitest'
import HomeView from '../HomeView.vue'
import { profile } from '@/content/profile'
import { work } from '@/content/work'
import { mountWithApp } from '@/__tests__/mountWithApp'

describe('HomeView', () => {
  it('shows the headline from the profile', async () => {
    const { wrapper } = await mountWithApp(HomeView)
    expect(wrapper.get('h1').text()).toBe(profile.headline)
  })

  it('lists every work entry, linking to its page', async () => {
    const { wrapper } = await mountWithApp(HomeView)
    const links = wrapper.findAll('#work a').map((link) => link.attributes('href'))
    expect(links).toEqual(work.map((entry) => `/work/${entry.slug}`))
  })

  it('links to the email address in the contact section', async () => {
    const { wrapper } = await mountWithApp(HomeView)
    expect(wrapper.find(`#contact a[href="mailto:${profile.email}"]`).exists()).toBe(true)
  })
})
