# AlfAnime

AlfAnime is an anime discovery and viewing website built with React and Vite.

## What it includes

- Anime discovery, search, seasonal browsing and airing schedules powered by AniList metadata.
- Anime information pages and episode metadata.
- A responsive interface with watch history and personal settings.
- A built-in player interface designed for authorized video sources.

## Deployment

The frontend is deployed on Vercel. Public anime metadata and episode metadata are routed through the AlfAnime backend hosted on Render:

`https://nami-backend-4k19.onrender.com`

The Vercel rewrites intentionally expose the public metadata routes only. Playback integrations must be connected to sources that AlfAnime is authorized to stream or embed.

## Local development

Requirements: Node.js and npm.

```bash
npm ci
npm run dev
```

Production build:

```bash
npm run build
```

## Technology

React, Vite, TypeScript, AniList GraphQL, HLS.js, Artplayer and styled-components.

## License

This repository is based on the upstream AlfAnime project and retains its AGPL-3.0 license. See [LICENSE](./LICENSE) for the full terms.
