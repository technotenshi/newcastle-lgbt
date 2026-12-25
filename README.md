# Newcastle LGBT Website

This repository contains the source for the **Newcastle LGBT** site. It is built with [Nuxt 4](https://nuxt.com/) and Vue 3, with most content written in Markdown under the `content/` directory and served through Nuxt Content.

[![Codacy Badge](https://app.codacy.com/project/badge/Grade/458c411819a6488fb55ce082d7cc5d3b)](https://app.codacy.com?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade)

## Requirements
- Docker + Docker Compose (primary workflow — all `make` targets run inside the container)
- Node.js matching `.nvmrc` / `Dockerfile` + Yarn from `package.json#packageManager` for local development. CI separately exercises Node 24; Yarn is managed via Corepack

Install dependencies with:

```bash
yarn install
```

## Nuxt commands
- `yarn dev` – start the development server at `http://localhost:3000`
- `yarn build` – generate the static site into `.output/public`
- `yarn preview` – serve the latest build from `.output/public`

## Local development
Run the dev server locally:

```bash
yarn dev
```

If you are developing inside Docker or a remote environment, expose the server by setting the host:

```bash
HOST=0.0.0.0 yarn dev
```

## Static build & deployment
Create a production build and serve it locally:

```bash
yarn build
yarn preview
```

After `yarn build`, all deployable assets live under `.output/public`. Deploy by copying that directory to your hosting provider. For example, to publish over SSH:

```bash
yarn build
rsync -avz .output/public/ user@server:/var/www/newcastle-lgbt
```

Production is a static Cloudflare Pages deployment. Preview is useful locally, but validate `.output/public` with a static-only server when checking production image paths; a development or Nitro server is not equivalent to static hosting.

## Validation
Run linting and a production build before committing changes:

```bash
yarn lint
yarn build
```

`yarn lint` enforces code style, while `yarn build` verifies the site builds successfully for deployment. To automatically fix lint issues when possible:

```bash
yarn lint:fix
```

## Docker workflow

The project includes a `Dockerfile`, `docker-compose.yml`, and `Makefile` for containerized development. Prefer `make` targets over raw `yarn` commands.

| Command | What it does |
|---|---|
| `make install` | Build Docker images |
| `make install-dependencies` | Install npm dependencies inside the container |
| `make develop` | Start dev server at `http://localhost:3000` |
| `make lint` | Run ESLint checks |
| `make lint-fix` | Auto-fix ESLint issues |
| `make build` | Generate static site into `.output/public` |
| `make preview` | Build then serve preview at `http://localhost:3001` |
| `make prod` | Alias for `make preview` |
| `make audit` | Dependency vulnerability audit |
| `make peer-requirements` | Explain yarn peer dependency requirements |
| `make git-maintenance` | Prune stale remote refs + run git gc |
| `make down` | Stop and remove containers |
| `make logs` | Follow container logs |

## Project structure

```
pages/          # File-based routing (news uses /news/[year]/[month]/[day]/[slug].vue)
components/     # Shared Vue components (PascalCase filenames)
composables/    # Data-fetching layer: useNews, useEvents, useCouncil, useFeatures, useAsset
layouts/        # default.vue — global header, nav, and footer
server/
  routes/
    feed.xml.ts # RSS 2.0 feed — pre-rendered to /feed.xml at build time
utils/
  content.ts    # Normalization helpers: normaliseString, normaliseNumber, parseMeta
  assets.ts     # Centralized image/asset URL resolution
content/
  news/         # Markdown news articles
  events/       # Markdown event listings
  council/      # Council member profiles (position-N-*.md)
  features.json # Homepage feature cards
assets/         # Static styles and images (Bootstrap 5 + custom Mobirise-derived theme)
plugins/
  bootstrap.client.ts  # Bootstrap JS (client-only) — collapse.js + carousel.js only; Popper.js excluded
```

## Content conventions

**News articles** live in `content/news/` as Markdown files with YAML frontmatter. The URL path is date-based: `/news/YYYY/MM/DD/slug`. Set `draft: true` in frontmatter to hide an article from listings.

**Events** in `content/events/` are sorted by date ascending; past events are filtered out by default.

**Council members** in `content/council/` use the filename prefix `position-N-` to control display order.

**Features** are defined in `content/features.json` as an array of objects consumed by `useFeatures`.

For the full authoring guide (frontmatter fields, filename format, body structure, image and citation conventions), see [`docs/content-authoring.md`](docs/content-authoring.md). This is an advocacy site, not neutral journalism: articles on anti-LGBTQ+ policy or the people behind it follow [`docs/editorial-checklist.md`](docs/editorial-checklist.md).

**Images** should use `.png` format and always include descriptive alt text. Asset URLs are resolved through `useAsset` / `utils/assets.ts`, which handles `~/assets` paths, relative paths, and external URLs.

## Coding conventions

- **Naming:** PascalCase for component files (`LatestNews.vue`), camelCase for composables (`useNews.ts`)
- **Style:** Semicolons required; no unused variables or components (enforced by ESLint in `eslint.config.mjs`)
- **Types:** Use the typed interfaces `NewsItem`, `EventItem`, `CouncilMember`, `FeatureItem` from their respective composables
- **Sorting:** News by date DESC then `order` field; events by date ASC; council by `position` number
- **SEO:** Every page calls `useSeoMeta({ title, description })` — `nuxt-seo-utils` auto-generates OG, Twitter, and canonical tags from those two fields. Do not set `og:title`, `og:description`, `og:url`, `twitter:title`, `twitter:description`, or `<link rel="canonical">` manually. Set image/card fields through `useSocialImage()` as described below. Page titles must be the short form only (e.g. `'News'`) — the site name suffix is appended automatically.
- **RSS feed:** `/feed.xml` is pre-rendered at build time from `server/routes/feed.xml.ts`. It contains the 20 most recent non-draft news articles. RSS autodiscovery `<link>` is injected via `app.head` in `nuxt.config.ts`. A visible "RSS Feed" link appears in the footer.
- **OG images:** Built with the `useSocialImage()` composable, which returns the absolute IPX URL and queues the same path for prerendering. Pass the result to `useSeoMeta({ ogImage, twitterImage })`. `node scripts/verify-social-images.mjs` checks the built output.
- **Schema.org:** Use `useSchemaOrg([defineOrganization(...)])` / `useSchemaOrg([defineArticle(...)])` — helpers must be wrapped in `useSchemaOrg([...])`.
- **Links:** No trailing slashes on internal links; no absolute `https://newcastle.lgbt/...` URLs in content (use relative paths). `nuxt-link-checker` enforces this during `make develop` and warnings are treated as errors.
- **Images:** Use `<NuxtImg>` for local images (served via IPX as WebP). Use `loading="lazy"` and `decoding="async"` on plain `<img>` tags.

## CI/CD

A GitHub Actions workflow (`.github/workflows/yarn-nuxt.yml`) runs `yarn install --immutable`, `yarn lint`, and `yarn build` on every push and pull request targeting `main`. Run the same checks locally before pushing. A second workflow (`.github/workflows/dependency-audit.yml`) runs a recursive dependency audit on pushes to `main`, weekly, and on pull requests that change `package.json`, `yarn.lock` or the gate's own files; it fails on critical or high advisories that are not in the [audit exception register](docs/maintenance/audit-exceptions.md), which also explains how to run it locally and how to add or renew an exception. Renovate owns routine version-update PRs; `.github/dependabot.yml` disables npm version-update PRs with a zero limit while repository-configured Dependabot security updates remain separate.

## Modules

| Module | Purpose |
|---|---|
| `@nuxt/content` | Parses Markdown/JSON from `content/` into a SQLite-backed queryable collection |
| `@nuxt/image` | Serves `assets/` images as WebP via IPX (`/_ipx/...`). Use `<NuxtImg>` for local images. |
| `@nuxtjs/sitemap` | Generates `/sitemap.xml` at build time (`zeroRuntime: true`) |
| `@nuxtjs/robots` | Generates `robots.txt` at build time — do not create `public/robots.txt` manually |
| `nuxt-og-image` | Disabled (`enabled: false`) — renderer setup deferred; OG images set via `useSocialImage` and `useSeoMeta` |
| `nuxt-schema-org` | Schema.org JSON-LD via `useSchemaOrg([defineOrganization(...)])` etc. |
| `nuxt-link-checker` | Checks for broken/malformed links during dev; warnings are treated as errors |
| `nuxt-seo-utils` | Auto-generates OG, Twitter, canonical tags and appends site name to page titles |
| `feed` | Generates the RSS 2.0 feed at `/feed.xml` via `server/routes/feed.xml.ts` (pre-rendered at build time) |

## Further documentation

- [`docs/content-authoring.md`](docs/content-authoring.md) — full authoring guide for news articles and events
- [`docs/editorial-checklist.md`](docs/editorial-checklist.md) — advocacy-forward writing checklist for sensitive political/historical topics
- [`docs/image-generation-guide.md`](docs/image-generation-guide.md) — AI image generation prompts, aspect ratios, and lighting rules
- [`docs/research/`](docs/research/) — standing background dossiers on recurring subjects named in articles
- [`docs/DECISIONS.md`](docs/DECISIONS.md) — dated decision log for this repo, read before proposing an architectural or workflow change
- [`AGENTS.md`](AGENTS.md) — concise cross-tool rules and task-specific documentation routing
- [`docs/agents/agent-configuration.md`](docs/agents/agent-configuration.md) — instruction loading, model routing, skill visibility and native file protections

## License
This project uses different custom licenses for software, journalism, community resources and branding, and excludes Anthropic from all of them. It is not OSI open source. Versions published earlier under the MIT License remain available under it.

- [LICENSE.md](LICENSE.md): which license applies where, third party exceptions, contributing and permissions
- [AI-POLICY.md](AI-POLICY.md): AI and automated access
- [TRADEMARKS.md](TRADEMARKS.md): name, icons and visual identity
