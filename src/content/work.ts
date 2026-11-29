import type { WorkEntry } from './types'

/**
 * The work shelf. Order here is the order on the Home page.
 * To add a piece: add one object to this array. The Home grid, the
 * /work/<slug> page and the prerendered HTML all pick it up.
 *
 * All entries below are lorem ipsum placeholders.
 */

const loremSections = [
  {
    heading: 'Overview',
    body: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    ],
  },
  {
    heading: 'The problem',
    body: [
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.',
    ],
  },
  {
    heading: 'Process',
    body: [
      'Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis.',
      'Praesent dapibus, neque id cursus faucibus, tortor neque egestas augue, eu vulputate magna eros eu erat. Aliquam erat volutpat. Nam dui mi, tincidunt quis, accumsan porttitor, facilisis luctus, metus.',
    ],
  },
  {
    heading: 'Outcome',
    body: [
      'Phasellus ultrices nulla quis nibh. Quisque a lectus. Donec consectetuer ligula vulputate sem tristique cursus. Nam nulla quam, gravida non, commodo a, sodales sit amet, nisi.',
    ],
  },
]

const loremHighlights = [
  { value: '00%', label: 'Lorem ipsum dolor' },
  { value: '0×', label: 'Consectetur adipiscing' },
  { value: '000', label: 'Sed do eiusmod' },
]

const loremGallery = [
  { alt: 'Lorem ipsum, image 1' },
  { alt: 'Lorem ipsum, image 2' },
  { alt: 'Lorem ipsum, image 3' },
]

export const work: WorkEntry[] = [
  {
    slug: 'project-one',
    title: 'Lorem ipsum dolor',
    summary: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
    year: 2026,
    client: 'Lorem Inc.',
    role: 'Lorem ipsum',
    stack: ['Lorem', 'Ipsum', 'Dolor'],
    cover: { alt: 'Lorem ipsum dolor, cover' },
    highlights: loremHighlights,
    sections: loremSections,
    gallery: loremGallery,
    links: [{ label: 'Lorem ipsum', href: 'https://example.com' }],
  },
  {
    slug: 'project-two',
    title: 'Sit amet consectetur',
    summary: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.',
    year: 2025,
    client: 'Dolor Ltd.',
    role: 'Lorem ipsum',
    stack: ['Lorem', 'Ipsum'],
    cover: { alt: 'Sit amet consectetur, cover' },
    highlights: loremHighlights,
    sections: loremSections,
    gallery: loremGallery,
    links: [{ label: 'Lorem ipsum', href: 'https://example.com' }],
  },
  {
    slug: 'project-three',
    title: 'Adipiscing elit',
    summary: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
    year: 2024,
    client: 'Amet & Co.',
    role: 'Lorem ipsum',
    stack: ['Lorem', 'Ipsum', 'Dolor', 'Sit'],
    cover: { alt: 'Adipiscing elit, cover' },
    highlights: loremHighlights,
    sections: loremSections,
    gallery: loremGallery,
    links: [{ label: 'Lorem ipsum', href: 'https://example.com' }],
  },
  {
    slug: 'project-four',
    title: 'Sed do eiusmod',
    summary: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.',
    year: 2023,
    client: 'Personal project',
    role: 'Lorem ipsum',
    stack: ['Lorem', 'Ipsum'],
    cover: { alt: 'Sed do eiusmod, cover' },
    highlights: loremHighlights,
    sections: loremSections,
    gallery: loremGallery,
    links: [{ label: 'Lorem ipsum', href: 'https://example.com' }],
  },
]

export function findWork(slug: string): WorkEntry | undefined {
  return work.find((entry) => entry.slug === slug)
}

/** The entry after this one, wrapping around to the first. Used for "Next project". */
export function nextWork(slug: string): WorkEntry | undefined {
  const index = work.findIndex((entry) => entry.slug === slug)
  if (index === -1 || work.length < 2) return undefined
  return work[(index + 1) % work.length]
}
