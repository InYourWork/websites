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
- `src/appMarkup.ts` — composes the hero DOM shell from the per-page markup modules in
  `src/pages/` (concatenated in the original order, so the injected DOM is unchanged).
- `src/pages/` — **one module per page**: `shell` (nav/canvases), `home` (hero + browse
  axis), `shop` (product list), `product` (detail), `cart`, `checkout`. Each exports its
  markup fragment + page metadata (`route`, `sectionId`, `titleKey`); `cart`/`checkout`
  also hold their own pure helpers. `src/pages/index.ts` is the page registry.
- `src/three/HeroScene.ts` — the three.js engine (renderer, calibration, 4-state pose
  timeline, hover springs, fly-to-cart, detail mini-renderer, offscreen image gen).
  The page sections stay state-machine driven here (they share the engine closure);
  only pure maths is factored out.
- `src/three/easing.ts` — bezier easing helpers used by the pose/panel animations.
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

## Pages architecture
The site is a single persistent 3D scene shared by every route, so the engine keeps one
imperative closure (`initEmberWick`) rather than re-mounting WebGL per page — that is what
preserves the hero↔browse horizontal axis and the no-reload transitions. To keep "one page
per file" readable at the code level WITHOUT changing runtime behaviour, the shell is split
along page boundaries:

- **Markup** lives in `src/pages/<page>.ts` (`SHELL/HOME/SHOP/PRODUCT/CART/CHECKOUT_MARKUP`
  + `*Meta`). `src/appMarkup.ts` concatenates them in the original order; the resulting
  `APP_MARKUP` string is byte-identical to the pre-split single-file shell (verified).
- **Page-local pure logic** moved next to its page: `priceNum` → `cart`, `money /
  validEmail / luhn` → `checkout`; bezier easing → `src/three/easing.ts`. HeroScene imports
  these; the functions themselves are unchanged.
- **Route-driven sections** (`openList / openDetail / openCartPage / openCheckout` …) stay
  inside the engine closure because they mutate shared state (`view`, `poseT`, `cart`);
  moving them out would break the closure and the animations, so they are intentionally not
  relocated. Each page module documents which `sectionId` it owns and the engine binds to it.

Net effect: the file tree now mirrors the pages (`src/pages/*`), while the DOM and the WebGL
scene behave exactly as before.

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

## React page layer (real per-route components)
The top navigation links Shop, Read, Stores, Search (plus Basket / product detail /
cart / checkout) are now **real React components**, one file per route, mounted by a
hash router — not CSS-class toggles inside a single container. The imperative three.js
hero (`src/three/HeroScene.ts`) is preserved untouched and stays mounted for the whole
session; it is simply hidden (via `html.route-page`) whenever a content route is active,
so the WebGL scene and all its tuned detail never reload between pages.

- `src/app/store.tsx` — one framework-agnostic observable store (exposed as
  `window.__EW_STORE`) that is the single source of truth for the cart, the captured
  product images and the active language. The 3D hero writes into it (add-to-basket,
  model render) and the React pages read from it, so state survives every navigation.
- `src/app/useRoute.ts` — subscribes a component to `hashchange`; `src/router.ts` stays
  the parse/format authority.
- `src/App.tsx` — maps each route to its page component inside `PageShell`, and toggles
  `html.route-page` (hides the 3D layer, hands scroll to the page).
- `src/app/components/` — `Header` (real `<a href="#/…">` nav + language dropdown +
  live basket badge), `Footer`, `HomeEngine` (injects the tuned DOM shell and calls
  `initEmberWick()` once), `PageShell` (Header + main + Footer wrapper).
- `src/app/pages/` — `ShopPage`, `ProductPage`, `ReadPage`, `StoresPage`, `SearchPage`,
  `CartPage`, `CheckoutPage`. Each reuses the existing tuned CSS vocabulary
  (`.pl-*`, `.rd-*`, `.st-*`, `.se-*`, `.pd-*`, `.co-*`) so styling is identical to the
  former overlays.
- `src/three/ProductViewer.ts` — a **standalone** three.js viewer used by `ProductPage`.
  It spins up its own small renderer (same `RoomEnvironment` IBL, light rig, tone mapping
  and framing as the hero) so the detail page shows a live, drag-to-rotate 3D model without
  ever touching the home hero canvas (zero regression). GLBs come from the inlined base64
  `MODEL_URLS` and are cached module-wide. Products with no GLB (the pillar) fall back to
  the captured photo; a 3D/Photo toggle switches between them when both exist.

Routes (hash): `#/` and `#/browse` drive the 3D layer; `#/shop`, `#/product/:key`,
`#/read`, `#/stores`, `#/search`, `#/cart`, `#/checkout` render React pages.

### Language & state coherence
Every page consumes the store context (`useApp()`), so switching language in the header
re-renders the whole content subtree; the hero's own DOM is refreshed by
`refreshLiveText()` via `onLangChange`. The hero's animation loop is guarded so it never
forces navigation while a content page is active (`html.route-page`), keeping each route
stable. The cart, captured product images and language persist across every page because
they all live in the shared store.
