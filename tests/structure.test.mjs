import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = (p) => readFile(new URL(p, root), "utf8");
const exists = (p) => access(new URL(p, root)).then(() => true, () => false);

test("package pins toolchain and exposes full lifecycle scripts", async () => {
  const pkg = JSON.parse(await read("package.json"));
  assert.equal(pkg.type, "module");
  assert.match(pkg.scripts.build, /tsc --noEmit && vite build/);
  assert.ok(pkg.scripts.dev && pkg.scripts.preview && pkg.scripts.typecheck && pkg.scripts.test);
  // packageManager is intentionally omitted so corepack does not try to fetch a pinned pnpm version.
  assert.ok(pkg.engines && /node/.test(JSON.stringify(pkg.engines)));
  // esbuild (via Vite) needs its postinstall binary; approve it so pnpm's build-script gate does not fail.
  assert.ok(pkg.pnpm && Array.isArray(pkg.pnpm.onlyBuiltDependencies) && pkg.pnpm.onlyBuiltDependencies.includes("esbuild"));
  assert.ok(pkg.dependencies.react && pkg.dependencies.three);
});

test("TypeScript config is strict and JSON-resolvable", async () => {
  const ts = JSON.parse(await read("tsconfig.json"));
  assert.equal(ts.compilerOptions.strict, true);
  assert.equal(ts.compilerOptions.jsx, "react-jsx");
  assert.equal(ts.compilerOptions.resolveJsonModule, true);
  assert.equal(ts.compilerOptions.noEmit, true);
});

test("Vite uses relative base for subpath deployment", async () => {
  const vite = await read("vite.config.ts");
  assert.match(vite, /base:\s*["']\.\.\/["']|base:\s*["']\.\/["']/);
});

test("entry HTML mounts main.tsx with no inline module or importmap", async () => {
  const html = await read("index.html");
  assert.match(html, /\/src\/main\.tsx/);
  assert.ok(!/<script type="module">/.test(html), "no inline module script");
  assert.ok(!/importmap/.test(html), "no import map");
});

test("all source modules and assets are present", async () => {
  const files = [
    "src/main.tsx", "src/App.tsx", "src/ui.tsx", "src/vite-env.d.ts",
    "src/i18n.tsx", "src/data/i18n.ts", "src/data/catalog.json", "src/data/gallery.ts",
    "src/three/engine.ts", "src/hooks/useGallery.ts",
    "src/utils/crop.ts",
    "src/styles/tokens.css", "src/styles/global.css",
    "src/components/Nav.tsx", "src/components/Gui.tsx",
    "src/components/GalleryCanvas.tsx", "src/components/ProductPage.tsx",
    "src/components/PrintTile.tsx", "src/components/CartDrawer.tsx",
    "src/pages/GalleryPage.tsx", "src/pages/ShopPage.tsx",
    "src/pages/PrintDetailPage.tsx", "src/pages/CartPage.tsx", "src/pages/WishlistPage.tsx",
    "src/commerce/types.ts", "src/commerce/provider.ts", "src/commerce/client.ts",
    "src/commerce/config.ts", "src/commerce/index.ts", "src/commerce/react.tsx",
    "src/commerce/providers/local.ts", "src/commerce/providers/shopify.ts",
    "public/favicon.svg",
    "public/art/haunted-hall-sheet.jpg",
  ];
  for (const f of files) assert.ok(await exists(f), `missing ${f}`);
  assert.ok(!(await exists("src/index.html")), "no stray single-file source");
});

test("favicon is a static SVG and no secrets are shipped", async () => {
  const svg = await read("public/favicon.svg");
  assert.match(svg.trim(), /^<svg/);
  assert.ok(!/<script|href="http/i.test(svg), "svg has no script or external reference");
  assert.ok(!(await exists(".env")), "no .env file");
});

test("multi-page routing is wired with react-router", async () => {
  const pkg = JSON.parse(await read("package.json"));
  assert.ok(pkg.dependencies["react-router-dom"], "react-router-dom is a dependency");
  const main = await read("src/main.tsx");
  assert.match(main, /HashRouter/); // static hosting: hash routing so deep links survive refresh
  const app = await read("src/App.tsx");
  assert.match(app, /<Routes>/);
  for (const p of ['path="/"', 'path="/shop"', 'path="/print/:id"', 'path="/cart"', 'path="/wishlist"']) {
    assert.ok(app.includes(p), `route ${p} missing`);
  }
  for (const f of ["src/pages/GalleryPage.tsx", "src/pages/ShopPage.tsx", "src/pages/PrintDetailPage.tsx", "src/pages/CartPage.tsx", "src/pages/WishlistPage.tsx"]) {
    const src = await read(f);
    assert.match(src, /react-router-dom/, `${f} should use the router`);
  }
});

test("cart exists as BOTH a page and a drawer popup", async () => {
  const app = await read("src/App.tsx");
  const drawer = await read("src/components/CartDrawer.tsx");
  const ui = await read("src/ui.tsx");
  // route page still present
  assert.ok(app.includes('path="/cart"'), "cart page route kept");
  assert.ok(await exists("src/pages/CartPage.tsx"), "CartPage exists");
  // global drawer mounted in the shell (outside Routes, over every page)
  assert.match(app, /<CartDrawer\s*\/>/);
  assert.match(app, /UiProvider/, "shell wrapped in UiProvider");
  assert.match(app, /openCart|onBag/, "nav bag icon opens the drawer");
  // drawer reuses the SDK cart + links to the page
  assert.match(drawer, /useCommerce/, "drawer reads SDK cart");
  assert.match(drawer, /navigate\("\/cart"\)/, "drawer links to the cart page");
  assert.match(ui, /cartOpen/, "ui context tracks drawer open state");
});

test("responsive: mobile navigation + safe-area + desktop cap", async () => {
  const nav = await read("src/components/Nav.tsx");
  const css = await read("src/styles/global.css");
  // mobile hamburger surfaced in the nav bar (hidden on desktop, shown in the small-screen media block)
  assert.match(nav, /className="burger"/, "hamburger toggle button present");
  assert.match(nav, /mobile-menu/, "mobile menu panel present");
  assert.match(css, /\.burger\{display:block\}/, "burger shown on small screens");
  assert.match(css, /\.mobile-menu\{display:flex/, "mobile menu shown on small screens");
  // notch / home-bar safe areas respected on the key chrome
  assert.match(css, /env\(safe-area-inset-left\)/, "safe-area left inset used");
  assert.match(css, /env\(safe-area-inset-bottom\)/, "safe-area bottom inset used");
  // iOS automatic text inflation disabled
  assert.match(css, /-webkit-text-size-adjust:100%/, "text-size-adjust pinned");
  // ultrawide: fluid scale stays width-driven (fills like before) but is clamped so
  // it never stretches endlessly; the cap must be a LENGTH (px). A bare number (1.2)
  // would break min() -> --w invalid -> every calc(var(--w)) collapses to 0px on >=1441px.
  assert.match(css, /@media \(min-width:1441px\)/, "desktop/ultrawide cap media query present");
  assert.match(css, /--w:min\(100vw\/1440, [0-9.]+px\)/, "desktop --w clamps with a length cap");
  // base --w must be a plain width ratio, NOT height-constrained: constraining by vh made
  // tall desktops shrink + leave empty margins ("worse than before").
  const tokens = await read("src/styles/tokens.css");
  assert.match(tokens, /^\s*--w:100vw\/1440;/m, "--w base is width-driven (no vh shrink)");
  assert.doesNotMatch(tokens, /--w:min\(100vw\/1440, 100vh/, "base --w must not be height-constrained");
  // product grid must be FLUID + centred, never fixed-px columns that overflow their container
  assert.match(css, /\.p-grid\{[^}]*grid-template-columns:minmax\(0,712fr\) minmax\(0,638fr\)/, "product grid uses fr columns");
  assert.match(css, /\.p-grid\{[^}]*margin:0 auto/, "product grid centred");
});

test("first paint: gallery reveal is not blocked by web fonts", async () => {
  const engine = await read("src/three/engine.ts");
  const html = await read("index.html");
  // reveal must gate on the texture only — a stalled Google Fonts request must NOT
  // keep the hall hidden behind the veil (the original "long blank screen" cause).
  assert.match(engine, /tryStart\(\):\s*void\s*\{\s*if \(this\.started \|\| !this\.artReady\) return;/,
    "tryStart reveals on artReady alone");
  assert.doesNotMatch(engine, /this\.started \|\| !\(this\.artReady && this\.fontsReady\)/,
    "reveal no longer waits on fontsReady");
  // hard safety net: even if the texture request itself hangs, force-reveal
  assert.match(engine, /setTimeout\(\(\) => \{ this\.artReady = true; this\.tryStart\(\); \}, 2000\)/,
    "2s force-reveal safety net present");
  // fonts arriving late only refresh labels, they never gate the first reveal
  assert.match(engine, /document\.fonts\.ready\.then\(\(\) => \{ this\.fontsReady = true; this\.rebuildLabels\(\); \}\)/,
    "late fonts rebuild labels without gating reveal");
  // the 1.2MB gallery texture is preloaded so it downloads in parallel with the bundle
  assert.match(html, /rel="preload"[^>]*as="image"[^>]*haunted-hall-sheet\.jpg/, "gallery texture is preloaded");
});

test("rendering: adaptive quality + GPU + no per-frame allocation", async () => {
  const engine = await read("src/three/engine.ts");
  // prefer the discrete GPU when the device has one (big frame-rate win, zero visual cost)
  assert.match(engine, /powerPreference:\s*"high-performance"/, "webgl context requests high-performance GPU");
  // device-pixel-ratio is capped per breakpoint instead of a fixed 2 (which quadruples fill rate)
  assert.match(engine, /dprCap = isSmall\(\) \? 1\.5 : 1\.75/, "DPR ceiling is breakpoint-aware");
  assert.doesNotMatch(engine, /Math\.min\(devicePixelRatio, 2\)/, "no hard devicePixelRatio cap of 2");
  // adaptive resolution lives in [1.0, cap] and is disabled under reduced motion
  assert.match(engine, /Math\.max\(1\.0, this\.dprCur - 0\.25\)/, "adaptive DPR floors at 1.0");
  assert.match(engine, /Math\.min\(this\.dprCap, this\.dprCur \+ 0\.25\)/, "adaptive DPR ceilings at dprCap");
  assert.match(engine, /if \(RM \|\| t - this\.lastAdapt < 0\.5\) return;/, "quality adapts are gated off under reduced motion + cooldown");
  // the hot walk branch reuses a cached pose instead of allocating every frame (GC jank)
  assert.match(engine, /this\.wp\.th = this\.th; this\.poseToCam\(this\.wp\);/, "walk branch reuses cached pose");
  assert.doesNotMatch(engine, /Object\.assign\(\{\}, this\.walkPose\(\)/, "no per-frame object allocation in loop");
});

test("product page: collection title never exceeds viewport", async () => {
  const css = await read("src/styles/global.css");
  // the band heading must not use a negative left margin — a block's auto width =
  // container - margins, so a negative margin made the h3 WIDER than the viewport and
  // clipped its first letter under #page{overflow-x:hidden}.
  assert.match(css, /\.band h3\{[^}]*margin:0;[^}]*max-width:100%/, "band h3 has zero margin + max-width:100%");
  assert.doesNotMatch(css, /\.band h3\{[^}]*margin:[^;]*calc\(-/, "no negative margin on band h3");
  // band has symmetric horizontal padding so the heading is inset from both edges
  assert.match(css, /\.band\{[^}]*padding:calc\(36 \* var\(--w\)\) calc\(48 \* var\(--w\)\)/, "band has left+right padding");
});

test("box-shadow inside an overflow container must have padding room", async () => {
  const css = await read("src/styles/global.css");
  // .band-cards scrolls (overflow-x:auto) AND its cards draw an outer box-shadow frame
  // (0 0 0 7*--w) + hover translateY. overflow:auto clips that shadow unless the container
  // reserves padding >= the outward spread. Guard: every overflow band-cards rule has padding.
  const rules = css.match(/\.band-cards\{[^}]*\}/g) || [];
  assert.ok(rules.length >= 2, "base + mobile .band-cards rules exist");
  for (const r of rules) {
    if (/overflow-x:\s*auto/.test(r)) {
      assert.match(r, /padding:\s*\S/, `${r.slice(0, 40)}… overflow:auto needs padding or the box-shadow is clipped`);
    }
  }
  // the earlier cart-drawer fix must stay guarded too (.ditems scrolls, .dthumb has a 5px shadow)
  assert.match(css, /\.ditems\{[^}]*padding:[^}]*calc\(8 \* var\(--w\)\)/, "drawer list keeps shadow-room padding");
});

test("nav links with min-height must vertically centre their label", async () => {
  const css = await read("src/styles/global.css");
  // .nav .links a carries min-height:24px (tap target). A block-level <span> label inside a
  // taller-than-text box flows from the TOP, so the label sat above the logo. The <a> must be a
  // centred flex container so the text is vertically centred within its min-height.
  const rule = (css.match(/\.nav \.links a\{[^}]*\}/) || [""])[0];
  assert.match(rule, /min-height:24px/, "tap-target min-height kept");
  assert.match(rule, /display:flex/, "nav link is a flex box");
  assert.match(rule, /align-items:center/, "nav link label vertically centred");
});

test("gallery HUD: caption must not intercept the toggle button clicks", async () => {
  const css = await read("src/styles/global.css");
  // The caption is a full-width layout box painted after .toggle (same stacking level), so
  // with pointer-events:auto it swallowed clicks on the GALLERY/LIST toggle. It must be a
  // pass-through container; only the real ENTER button stays clickable.
  assert.match(css, /\.caption\{[^}]*pointer-events:none/, "caption container is click-transparent");
  assert.match(css, /\.enterlink\{[^}]*pointer-events:auto/, "enter button re-enabled inside caption");
  // toggle lifted above the caption as a second guard
  assert.match(css, /\.toggle\{[^}]*z-index:2/, "toggle sits above the caption layer");
});
