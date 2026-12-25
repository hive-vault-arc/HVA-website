# Origin Brand Studio

A standalone Next.js App Router reconstruction of the recovered Origin site. All page and component source files use TypeScript and TSX. The application serves its own styles and media and does not load the original site or its runtime.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`. For a production check, run `npm run typecheck`, `npm run build`, and `npm start`.

## Structure

- `app/` contains thin route entry points, metadata and the submission API.
- `src/components/pages/` composes sections for each route.
- `src/components/sections/` contains the recovered page sections in TSX.
- `src/components/layout/` holds shared navigation, calls to action and footers.
- `src/components/motion/` contains local artwork and animation implementations.
- `src/components/interactive/` contains menus, forms, search and interaction logic.
- `public/styles/` contains locally scoped responsive styles. `public/media/` holds local assets.
- `tools/` contains one-time migration and media-processing utilities. The running application does not depend on the archived HTML.

## Forms

Copy `.env.example` to `.env.local` and set `CONTACT_WEBHOOK_URL` and `NEWSLETTER_WEBHOOK_URL` to your delivery endpoints. The API returns an unavailable response until the appropriate endpoint is configured.

## Maintenance

The recovered source is preserved separately in `../originbrandstudio-original`. Edit the TSX and styles directly for normal development. The migration utility overwrites generated sections, so run it only when intentionally rebuilding them from that archive. The media optimization utility requires FFmpeg. `node tools/prune-media.mjs` previews unused generated assets and `node tools/prune-media.mjs --apply` removes those copies.

The original proprietary canvas effects were recreated locally. Their motion is an approximation and may differ from the recovered preview. Reduced-motion settings are respected by the local effects.
