/**
 * Shapes for everything the site renders. Pages never hard-code content:
 * they read it from `site.ts`, `profile.ts` and `work.ts`, typed by these interfaces.
 */

export interface Link {
  label: string
  href: string
}

/** An image. Without `src`, a neutral placeholder of the same shape is shown. */
export interface Media {
  src?: string
  alt: string
}

export interface Profile {
  name: string
  location: string
  /** Main heading on Home. */
  headline: string
  /** Paragraph under the headline. */
  intro: string
  /** "About" section paragraphs. */
  about: string[]
  email: string
  links: Link[]
}

/** A key result shown as a big number on a case study, e.g. { value: '86%', label: 'smaller table' }. */
export interface Highlight {
  value: string
  label: string
}

export interface WorkSection {
  heading: string
  /** Each string is one paragraph. */
  body: string[]
}

export interface WorkEntry {
  /** URL segment: /work/<slug>. Lowercase letters, digits and dashes. */
  slug: string
  title: string
  /** One or two sentences, shown on the Home card and as the page description. */
  summary: string
  year: number
  /** Company, client or "Personal project". */
  client: string
  role: string
  stack: string[]
  /** Cover image: Home card and top of the case study. */
  cover: Media
  highlights: Highlight[]
  sections: WorkSection[]
  gallery: Media[]
  links: Link[]
}

export interface Site {
  /** Production URL, no trailing slash. Used for canonical and Open Graph tags. */
  url: string
  /** Default page title. */
  title: string
  /** Default meta description. */
  description: string
  repo: string
}
