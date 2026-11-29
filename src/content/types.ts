/**
 * Shapes for everything the site renders. Pages never hard-code content:
 * they read it from `profile.ts` and `work.ts`, typed by these interfaces.
 */

export interface Link {
  label: string
  href: string
}

export interface Profile {
  name: string
  /** One-line positioning, used as the main heading on Home. */
  headline: string
  /** Short line under the headline. */
  tagline: string
  location: string
  /** Intro paragraphs at the top of Home. */
  intro: string[]
  /** "About" section paragraphs (career story). */
  about: string[]
  email: string
  links: Link[]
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
  role: string
  stack: string[]
  links: Link[]
  sections: WorkSection[]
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
