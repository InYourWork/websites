# Ember & Wick — 3D Hero (React + Vite + TypeScript)

A production-style e-commerce **hero site** for the home-fragrance brand *Ember & Wick*,
built on **Three.js 0.160** — a real WebGL product cluster (5 GLB candle/diffuser models +
one procedural pillar candle), driven through a linear four-state flow with a complete
client-side shopping / checkout loop.

This repo is the **modular engineering rebuild** of the original single-file demo: the
code is split into a data layer, a three.js scene engine, a static DOM shell, and a React
mount — with all models vendored locally so there is **no runtime CDN dependency** for meshes.

## Highlights
- **Multi-page routing** (hash router): Home `#/`, Browse `#/browse`, Product list `#/shop`,
  Product detail `#/product/:key`, Cart `#/cart`, Checkout `#/checkout` — each is its own
  addressable page (forward/back, direct refresh) while the 3D scene stays resident and never reloads.
- **Hero pose** `hero → browse` unified easing on one `poseT` timeline.
- **Grounded 3D products**: per-product raycast hover (only the pointed product lifts), contact
  shadows glued to the floor, no whole-cluster horizontal drift on mouse-move.
- **Click-to-add** with an arcing fly-to-basket token, live cart drawer, quantities, totals.
- **Full checkout**: delivery (required fields + email) → payment (Card / PayPal / Klarna, Luhn
  card check, auto 4-digit grouping) → order confirmation with an order id; cart clears.
- **Product imagery generated from the 3D meshes** (offscreen render to PNG data URLs) used in
  the list + detail "Photo" view; a separate mini-renderer powers the draggable 3D detail viewer.

## Tech
- Vite + React 18 + TypeScript. `three@0.160.0`. No backend (preview/demo only).
- Fonts: Google Fonts (Lora, Geist) with local fallbacks. Models: base64-inlined `.glb`.

## Project layout
```
index.html                 # Vite entry (body.pre gate)
package.json               # scripts: dev / build (vite build → dist/) / preview
vite.config.ts             # base './', vendor manualChunks
src/
  main.tsx                 # mount + error overlay
  App.tsx                  # injects DOM shell, boots the scene engine
  appMarkup.ts             # hero DOM shell (nav / canvas / overlays / checkout)
  styles/global.css        # all styling (ported from the original <style>)
  router.ts                # hash router: #/, #/browse, #/shop, #/product/:key, #/cart, #/checkout
  three/
    HeroScene.ts           # WebGL engine: renderer, calibration, pose timeline,
                           #   hover springs, fly-to-cart, detail renderer, image gen
    data.ts                # PRODUCTS / CUT_POSE / DESCRIPTIONS / SHIPPING / PAYMENTS
    models.ts              # GLB url map (bundled via ?url)
WEBSITE.md                 # engineering handoff notes
```

## Run locally
```bash
npm install       # or pnpm install
npm run dev       # http://localhost:5173
npm run build     # emits dist/ (static, base './')
npm run preview   # serve the built dist/
```

## Swap the catalogue
All products, prices, mockup pixel-bounds, labels and copy live in `src/three/data.ts`.
Point `glb:` at your own model data URLs, or regenerate `src/three/models-bundle.js` from
your `.glb` files as base64 (`models.ts` re-exports it). `name` is a string; `label` is a `[title, type]` pair.

## Limitations
- Checkout is a client-side demo: nothing is transmitted, persisted, or charged.
- Not a published storefront; deploy `dist/` to any static host under a sub-path (relative base).
