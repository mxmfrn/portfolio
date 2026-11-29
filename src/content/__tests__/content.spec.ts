import { describe, expect, it } from 'vitest'
import { profile } from '../profile'
import { findWork, nextWork, work } from '../work'

describe('work entries', () => {
  it('has at least one entry', () => {
    expect(work.length).toBeGreaterThan(0)
  })

  it('uses unique slugs', () => {
    const slugs = work.map((entry) => entry.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it.each(work)('$slug has a URL-safe slug and the fields every page needs', (entry) => {
    expect(entry.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    expect(entry.title.trim()).not.toBe('')
    expect(entry.summary.trim()).not.toBe('')
    expect(entry.role.trim()).not.toBe('')
    expect(entry.client.trim()).not.toBe('')
    expect(entry.cover.alt.trim()).not.toBe('')
    for (const media of entry.gallery) {
      expect(media.alt.trim()).not.toBe('')
    }
    expect(entry.sections.length).toBeGreaterThan(0)
    for (const section of entry.sections) {
      expect(section.heading.trim()).not.toBe('')
      expect(section.body.length).toBeGreaterThan(0)
    }
    for (const link of entry.links) {
      expect(link.href).toMatch(/^https:\/\//)
    }
  })

  it('finds an entry by slug, and returns undefined for an unknown one', () => {
    const first = work[0]!
    expect(findWork(first.slug)).toBe(first)
    expect(findWork('does-not-exist')).toBeUndefined()
  })

  it('links each entry to the next one, wrapping around to the first', () => {
    const expected = work.map((_, index) => work[(index + 1) % work.length])
    const actual = work.map((entry) => nextWork(entry.slug))
    expect(actual).toEqual(work.length > 1 ? expected : [undefined])
    expect(nextWork('does-not-exist')).toBeUndefined()
  })
})

describe('profile', () => {
  it('has the content Home needs', () => {
    expect(profile.name.trim()).not.toBe('')
    expect(profile.headline.trim()).not.toBe('')
    expect(profile.intro.trim()).not.toBe('')
    expect(profile.about.length).toBeGreaterThan(0)
    expect(profile.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)
  })
})
