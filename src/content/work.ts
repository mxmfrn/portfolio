import type { WorkEntry } from './types'

/**
 * The work shelf. Order here is the order on the Home page.
 * To add a piece: add one object to this array. The Home list, the
 * /work/<slug> page and the prerendered HTML all pick it up.
 */
export const work: WorkEntry[] = [
  {
    slug: 'this-portfolio',
    title: 'How this site is built',
    summary:
      'The portfolio itself: a prerendered Vue 3 and TypeScript site where every page is driven by typed content data.',
    year: 2026,
    role: 'Design and development',
    stack: ['Vue 3', 'TypeScript', 'Vite', 'vite-ssg', 'Vitest', 'Vercel'],
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/mxmfrn/portfolio' },
      { label: 'Live site', href: 'https://maximeferain.vercel.app' },
    ],
    sections: [
      {
        heading: 'Why Vue',
        body: [
          'Vue 3 with the Composition API is where I have the most depth, from years of production work and a Vue 2 to Vue 3 migration. Building the portfolio in it means every decision here is one I can explain.',
        ],
      },
      {
        heading: 'Prerendered pages',
        body: [
          'Each page is rendered to static HTML at build time with vite-ssg. Link previews, search engines and slow connections get real content immediately, and Vue takes over in the browser after that.',
        ],
      },
      {
        heading: 'Content as typed data',
        body: [
          'Pages never hard-code content. Profile details and work entries live in typed TypeScript files, so adding a project means adding one object, and the compiler catches a missing field before it ships.',
        ],
      },
      {
        heading: 'Workflow',
        body: [
          'Every change goes through a branch and a pull request with its own Vercel preview. Type checking, linting (Oxlint and ESLint), Prettier and Vitest tests keep the code consistent.',
        ],
      },
    ],
  },
]

export function findWork(slug: string): WorkEntry | undefined {
  return work.find((entry) => entry.slug === slug)
}
