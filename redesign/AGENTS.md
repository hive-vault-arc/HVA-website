<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## H.V.A visual reference

Ali approved `public/media/hva-amber-glass-reference.png` as a reusable visual reference. It shows a luminous amber glass sphere with dark navy reflections on a warm, light studio surface. Use this direction in other suitable areas when requested, keeping the light background and realistic glass reflections. Preserve existing section designs unless Ali asks for changes.

## CTA design

Keep the approved CTA design, geometry, typography and hover animation unchanged. Reuse the existing CTA for new placements. Change its appearance only when Ali explicitly requests a CTA design change.

## Redesign app conventions

This directory is a standalone Next.js app within the H.V.A website repository. Use its own package lock and run its commands here.

- Keep routes and request handlers in `app/`, page composition in `src/components/pages/`, shared navigation and footer in `src/components/layout/`, and feature sections in `src/components/sections/`. Recovered content lives in feature folders under `sections/recovered/`. Keep interaction state in `interactive/`, effects and shader code in `motion/`, and site data in `src/site/`.
- Follow the H.V.A vault's Project Agent Operating Playbook. Keep normal source files under 300 lines and prefer functions under 50 lines. Split by responsibility at framework-native boundaries. Longer recovered markup, translations, and tightly coupled rendering or interaction code warrant review before extraction.
- Preserve existing stylesheet order. Ordered entry files in `app/` import feature styles in `app/styles/`. Keep generated route styles and media in `public/`.
- Keep assets, routes, content and accessibility behavior intact during refactors. Verify representative routes at desktop and mobile widths. Compare rendered output against a baseline before calling a refactor complete.
- `public/styles/` contains generated route snapshots. `tools/migrate.mjs` is a one-time archive migration utility; both are exceptions to the normal source-size guideline.
