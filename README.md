# Portfolio

Maxime Ferain's portfolio. Live at **https://maximeferain.vercel.app**.

Vue 3 (Composition API) + TypeScript, styled with Tailwind CSS v4, built with Vite and
prerendered to static HTML with [vite-ssg](https://github.com/antfu-collective/vite-ssg).
Deployed on Vercel.

**All styling is Tailwind utility classes** in the templates. `src/assets/main.css` only
imports Tailwind; there are no other stylesheets or `<style>` blocks. Dark mode follows the
device (`dark:` classes).

## Commands

| Command                | What it does                                                     |
| ---------------------- | ---------------------------------------------------------------- |
| `pnpm install`         | Install dependencies                                             |
| `pnpm dev`             | Dev server with hot reload at http://localhost:5173              |
| `pnpm test:unit`       | Vitest in watch mode (`pnpm test:unit --run` to run once)        |
| `pnpm lint`            | Oxlint, then ESLint (both auto-fix what they can)                |
| `pnpm format`          | Prettier on `src/`                                               |
| `pnpm type-check`      | `vue-tsc` type check                                             |
| `pnpm build`           | Type check + prerendered production build into `dist/`          |
| `pnpm preview`         | Serve `dist/` locally at http://localhost:4173 to check a build  |

## How the project is organised

```
src/
├── content/          ← all the words on the site, as typed data
│   ├── types.ts      ← the shapes (Profile, WorkEntry, Site)
│   ├── site.ts       ← site URL, default title and description
│   ├── profile.ts    ← name, headline, intro, about, contact links
│   └── work.ts       ← the work entries (the "shelf")
├── views/            ← pages: HomeView, WorkView (/work/:slug case study), NotFoundView
├── components/       ← WorkCard (project card on Home), MediaFrame (image or placeholder)
├── composables/      ← usePageMeta: <title>, description, canonical, Open Graph tags
├── router/           ← route table
├── assets/main.css   ← `@import 'tailwindcss'`, nothing else
├── __tests__/        ← shared test helper (mountWithApp)
└── main.ts           ← app entry, created by vite-ssg
```

Pages never hard-code content: they read it from `src/content/`. Tests live next to what
they test, in `__tests__/` folders.

## Adding a piece of work

1. Open `src/content/work.ts`.
2. Add one object to the `work` array (the order of the array is the order on Home):

   ```ts
   {
     slug: 'my-project',                 // becomes /work/my-project
     title: 'My project',
     summary: 'One or two sentences for the Home card and link previews.',
     year: 2027,
     client: 'Company name',             // or 'Personal project'
     role: 'Design and development',
     stack: ['Vue 3', 'TypeScript'],
     cover: { src: '/work/my-project/cover.jpg', alt: 'Describe the image' },
     highlights: [{ value: '86%', label: 'smaller data table' }],
     sections: [{ heading: 'The problem', body: ['Paragraph one.', 'Paragraph two.'] }],
     gallery: [{ src: '/work/my-project/screen-1.jpg', alt: 'Describe the image' }],
     links: [{ label: 'Live site', href: 'https://…' }],
   },
   ```

   Images go in `public/` (e.g. `public/work/my-project/cover.jpg` → `src: '/work/my-project/cover.jpg'`).
   Leave out `src` and a grey placeholder of the same shape is shown instead.

3. That's it. The Home grid, the `/work/my-project` page and its prerendered HTML are all
   generated from it. TypeScript flags a missing field, and `content.spec.ts` checks that
   slugs are unique and URL-safe.

## How prerendering works

`pnpm build` runs `vite-ssg build`, which renders every route to its own HTML file:
`dist/index.html`, `dist/work/<slug>.html` and `dist/404.html`. Dynamic routes are
expanded in `vite.config.ts` (`ssgOptions.includedRoutes`) from the entries in `work.ts`.

Because the HTML already contains the content and the meta tags (set per page with
`usePageMeta`), link previews on LinkedIn, Slack or email and search engines see real
pages. In the browser, Vue then takes over and navigation happens without reloads.

## Deploying

Vercel is connected to this GitHub repo (personal Vercel account, Hobby plan).
`vercel.json` pins the install command, build command and output folder, and turns on
`cleanUrls` so `/work/my-project` serves `work/my-project.html`.

- **Pull request** → Vercel builds a preview and posts its link on the PR (private:
  requires being logged in to Vercel).
- **Merge to `main`** → Vercel deploys production at https://maximeferain.vercel.app.

Usual flow:

```sh
git switch -c feat/something
# …make changes, then check them…
pnpm lint && pnpm test:unit --run && pnpm build
git commit -am "Describe the change"
git push -u origin feat/something
gh pr create --fill
# check the Vercel preview link on the PR, then:
gh pr merge --squash --delete-branch
git switch main && git pull
```

## Placeholder content

Everything except **About** and **Contact** is lorem ipsum: the Home headline and intro,
the site description, and the four work entries in `work.ts` (`project-one` to
`project-four`). Replace them as the real content gets written.

## Not decided yet

Visual direction (fonts, colours), English only or English + French, a custom domain, a CV
download, a favicon, and the real projects.
