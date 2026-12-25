# H.V.A website redesign

The H.V.A redesign is a standalone Next.js App Router application under the H.V.A website repository's `redesign/` directory. It serves its own routes, styles and media. Run the commands below from `redesign/` when starting in the repository root.

## Run locally

```powershell
npm ci
npm run dev -- --port 3001
```

Open `http://localhost:3001`. Run `npm run build` to check types and compile production routes. Run `npm start -- --port 3001` to preview the production build after stopping the development server.

## Structure

- `app/` contains thin route entry points, metadata, APIs, and ordered stylesheet entry files. `app/styles/` holds the corresponding CSS modules grouped by feature.
- `src/components/pages/` composes sections for each route.
- `src/components/sections/` contains page sections in TSX. Feature folders under `sections/recovered/` keep longer imported sections and responsive views together.
- `src/components/layout/` holds shared navigation, calls to action and footers.
- `src/components/motion/` contains local artwork and animation implementations.
- `src/components/interactive/` contains menus, forms, search and interaction logic.
- `public/styles/` contains locally scoped responsive styles. `public/media/` holds local assets.
- `tools/` contains one-time migration and media-processing utilities. The running application does not depend on the archived HTML.

## Baseline

Commit `de20b6c` captures the existing redesign preview before the source files were split. It sits on top of the website's `origin/dev` commit `a63207f`. The site at the repository root remains available through its existing commands.

## Forms

Copy `.env.example` to `.env.local` and set `CONTACT_WEBHOOK_URL` and `NEWSLETTER_WEBHOOK_URL` to your delivery endpoints. The API returns an unavailable response until the appropriate endpoint is configured.

## Maintenance

The recovered source is preserved separately in the vault under `designs/originbrandstudio-original/`. The archive is outside this repository. Edit the TSX and styles directly for normal development. The migration utility overwrites generated sections, so run it only when intentionally rebuilding them from that archive. The media optimization utility requires FFmpeg. `node tools/prune-media.mjs` previews unused generated assets and `node tools/prune-media.mjs --apply` removes those copies.

The original proprietary canvas effects were recreated locally. Their motion is an approximation and may differ from the recovered preview. Reduced-motion settings are respected by the local effects.
