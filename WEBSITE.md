# Ember & Wick — 3D Hero (React + Vite + TS)

Engineering rebuild of the single-file Three.js hero site into a modular,
buildable project. Confirmed requirements and constraints below.

## Stack & build
- React 18 + TypeScript + Vite (default for application-like sites).
- `three` pinned to 0.160.0 (camera/projection calibration math is version-sensitive).
- Cloud build: `pnpm install && npm run build` → `dist/`. `base: "./"`.
- Product GLB models are vendored under `src/assets/models/` and imported with `?url`,
  so there is NO runtime CDN dependency for the meshes. Fonts load from Google Fonts.

## Layout map
- `src/main.tsx` — entry: mounts App, adds body `pre` class, global error overlay.
- `src/App.tsx` — injects the static DOM shell once, then boots the scene engine.
- `src/appMarkup.ts` — the hero DOM (nav/canvas/overlays/checkout) as a template literal.
- `src/three/HeroScene.ts` — the three.js engine (renderer, calibration, 4-state pose
  timeline, hover springs, fly-to-cart, detail mini-renderer, offscreen image gen).
- `src/three/data.ts` — PRODUCTS / CUT_POSE / DESCRIPTIONS / SHIPPING / PAYMENTS.
- `src/three/models.ts` — GLB url map.
- `src/styles/global.css` — all styling (ported verbatim from the original `<style>`).

## Behavior that MUST be preserved
- Four-state flow: hero -> browse (centered, click-to-add) -> list -> detail.
- Hover affects only the single pointed product (no whole-cluster horizontal drift).
- Products stay grounded; contact shadows follow their world position.
- Full shopping flow: cart drawer -> delivery (email + required fields) -> payment
  (Luhn card check) -> order confirmation with order id; cart clears.
- `name` is a string, `label` is a [name, type] array in PRODUCTS.

## Limitations
- Payment/checkout is client-side demo only: no order is sent anywhere, no backend,
  no persistence (matches platform: no form/DB/storage business API).
- Not formally published; this round is a preview version.
