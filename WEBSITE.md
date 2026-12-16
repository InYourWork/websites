# Ember & Wick — 3D Hero (React + Vite + TS)

Engineering rebuild of the single-file Three.js hero site into a modular,
buildable project. Confirmed requirements and constraints below.

## Stack & build
- React 18 + TypeScript + Vite (default for application-like sites).
- `three` pinned to 0.160.0 (camera/projection calibration math is version-sensitive).
- Cloud build: `pnpm install && npm run build` → `dist/`. `base: "./"`.
- Product GLB models are inlined as base64 data URLs in `src/three/models-bundle.js`,
  so the build has NO separate binary assets and NO runtime CDN for the meshes. Fonts load from Google Fonts.

## Layout map
- `src/main.tsx` — entry: mounts App, adds body `pre` class, global error overlay.
- `src/App.tsx` — injects the static DOM shell once, then boots the scene engine.
- `src/appMarkup.ts` — the hero DOM (nav/canvas/overlays/checkout) as a template literal.
- `src/three/HeroScene.ts` — the three.js engine (renderer, calibration, 4-state pose
  timeline, hover springs, fly-to-cart, detail mini-renderer, offscreen image gen).
- `src/three/data.ts` — PRODUCTS / CUT_POSE / DESCRIPTIONS / SHIPPING / PAYMENTS.
- `src/three/models.ts` — GLB url map.
- `src/styles/global.css` — all styling (ported verbatim from the original `<style>`).
- `public/website-sdk.js` — layout iframe SDK (height/overflow/anchor reports to console).
- `src/integrations/sdk.js` + `sdk.d.ts` + `SdkProvider.tsx` — backend integration seam
  (orders / analytics), inert until configured.

## Routing (multi-page)
- Hash router in `src/router.ts`; the 3D engine boots once and each route change calls the
  existing scene state functions (so WebGL is never torn down between pages).
- Routes: `#/` home, `#/browse` centered browse, `#/shop` product list, `#/product/:key` detail,
  `#/cart` full-page cart, `#/checkout` checkout. `applyRoute` normalizes open layers then drives them.

## Behavior that MUST be preserved
- Four-state flow: hero -> browse (centered, click-to-add) -> list -> detail.
- Hover affects only the single pointed product (no whole-cluster horizontal drift).
- Products stay grounded; contact shadows follow their world position.
- Full shopping flow: cart drawer -> delivery (email + required fields) -> payment
  (Luhn card check) -> order confirmation with order id; cart clears.
- `name` is a string, `label` is a [name, type] array in PRODUCTS.

## SDK integration (added)
Two inert-by-default integration seams, matching the workspace's other suites:

1. **Layout iframe SDK** — `public/website-sdk.js`, loaded in `index.html` before the app
   module. It reports embedded height / overflow / anchor-scroll to the site console via
   `postMessage`, and is a no-op when the page is opened standalone (no preview channel).
   Because this is an SPA, `src/router.ts` preserves the `iyw-preview` channel across route
   changes (`#iyw-preview=<channel>&p=<route>`); a normal/local visit still uses clean
   `#/shop` hashes exactly as before.

2. **Backend integration seam** — `src/integrations/sdk.js` (+ `sdk.d.ts`, `SdkProvider.tsx`).
   A single in-memory `getSdk()` adapter exposing `submitOrder / submitInquiry / trackEvent /
   trackPageView / getEventCount`. Defaults: `enabled=false`, `endpoint=null` → **every call
   is memory-only, nothing is sent and nothing is persisted**; results are an honest
   `{ ok:false, unconfigured:true }`. To connect a real backend later, edit only `sdkConfig`
   in `sdk.js` (set `enabled=true`, `endpoint=https://…`) and optionally put a bearer token in
   `sessionStorage['iyw-sdk-token']` (never written into source or the bundle).

### Privacy & data boundaries
- No customer PII (email / address) and no order payload reaches the integration layer
  unless the wiring is explicitly enabled; the seam itself transmits nothing while disabled.
- Event buffer is capped at 200 entries, kept in memory, and cleared on reload — never
  written to `localStorage`/`sessionStorage`.

## Limitations
- Payment/checkout is client-side demo only: while `src/integrations/sdk.js` keeps
  `enabled=false / endpoint=null` (the default), no order is sent anywhere, no backend, no
  persistence. It ships as a ready seam (see *SDK integration*) to connect a real order API
  later without touching the storefront.
- Not formally published; this round is a preview version.
