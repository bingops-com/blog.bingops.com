# BingOps blog

Static personal blog about cybersecurity, self-hosting, and DevOps, built with
Astro and Markdown content collections. The articles remain in English.

## Local development

```sh
npm ci
npm run dev
```

`npm run build` generates the static site in `dist/`. To inspect that build:

```sh
npx astro preview
```

## Frontend

- The shared layout, navigation, metadata, and footer live in `src/layouts/`
  and `src/components/`.
- `src/styles/global.css` owns the responsive layout and named color tokens
  for both themes. The visual direction uses a cool background, cobalt accents,
  the existing penguin, and the locally hosted Onest typeface. Its OFL license
  is included in `public/fonts/`.
- The homepage highlights the newest published article. Article previews reuse
  the first Markdown illustration unless a frontmatter `image` is provided.
  Astro generates responsive WebP images.
- Article pages include an estimated reading time and a table of contents
  generated from their Markdown headings. Article source files and URLs are
  preserved.
- Search opens with the header button or Ctrl/⌘ K. It loads the published article
  index on demand, supports keyboard navigation and Escape, and offers retry
  after a connection failure. Queries are matched literally and results use
  text nodes. Search and theme scripts are in `src/scripts/`.
- Theme selection follows the system until the reader chooses a theme; that
  choice is retained when browser storage is available. Navigation and articles
  remain usable without JavaScript.

## Content and delivery

Articles live in `src/content/blog/`; site identity, social links, and homepage
filtering are configured in `src/config.ts`. Draft and future-dated articles are
excluded from article pages, listings, topics, and the search index.

The existing GitHub workflow requests an image rebuild in the LabOps repository
on qualifying pushes and pull requests. Production is served by the existing
LabOps/Caddy deployment at `https://blog.bingops.com`; a local frontend build
does not publish it. This redesign does not change that hosting workflow.
