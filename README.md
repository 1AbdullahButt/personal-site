# Muhammad Abdullah Butt, personal site

One-page site for [1AbdullahButt](https://github.com/1AbdullahButt), AI Product Engineer. Built with [Astro](https://astro.build) as fully static HTML (no client-side JavaScript) and deployed on Vercel.

- Content lives in `src/data/site.js` (fixes, projects, links).
- Merged-PR and project counts are fetched from the GitHub search API at build time (`src/data/stats.js`), with a static fallback. Set `GITHUB_TOKEN` to avoid rate limits.
- `SITE_URL` sets the canonical origin (defaults to the Vercel URL). Set it when a custom domain is attached.
- `npm run og -- <prs> <projects>` re-renders `public/og.png`.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```
