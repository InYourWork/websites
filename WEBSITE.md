# Lilac Arbor 紫藤酒庄 — site handoff

Confirmed requirements / 已确认的需求

- Brand: **Lilac Arbor / 紫藤酒庄**, a **fictional** boutique winery theme: hillside vineyard + wisteria pergola. Simplified Chinese is the primary language (`zh-CN` is the default locale and uses the root path; `en-US` lives under `en/`).
- Structure comes from the `company` template: home page, one collection plus detail pages, and extra content pages. Navigation: 首页 / 酒庄故事 / 葡萄园 / 酒款 / 参观体验 / 联系预订.
- Template reuse: pages are registered in `src/pages/registry.json` (`wines/`, `story/`, `vineyard/`, `visit/`, `booking/`) and rendered by the existing section components. The template's `work` records carry the sample wines, `services` carries the vineyard parcels, and `process` carries the booking steps — the data contract in `src/content/types.ts` was extended, not rewritten.
- First screen: the vanilla WebGL point-cloud wisteria engine from the earlier single-file demo (`workspace tmp/website-26S1g1`, including the fixed `engine.js`: mediump precision everywhere, `precision` in the dust vertex shader, `.js-canvas-container` host). It now lives in `src/canopy/` and is mounted by `src/sections/CanopyHero.tsx` through `ref` + `useEffect`, disposing on unmount. Interactions kept: cursor push and brightening, scroll-driven fly-through, hover burst and re-assembly on the primary button, 2D petal layer, toggleable ambience, bloom / chromatic split / vignette / god-rays / grain.
- Runtime asset policy: **no external requests**. Fonts (Antonio, Manrope) are inlined as data URIs at the top of `src/styles/canopy.css`; sprite atlases (`sheet_a.png`, `sheet_b.png`, `rays.png`) load same-origin from `public/canopy` and fall back to procedural canvases if decoding fails.
- Degradation: `prefers-reduced-motion: reduce` and missing WebGL both show the static pergola poster `public/images/canopy-poster.svg`; the copy is rendered by the build so it is readable without JavaScript.
- Preview only: no publication, no version switch.

Prohibited claims / 禁止编造

- No real operating facts: prices, yields, awards, certifications, vintage claims or sales channels must not be invented. Every wine, parcel, experience, hour, address, phone and email is labelled 示例 / sample.
- Contact values in `src/content/business.json` are obvious placeholders (`hello@lilac-arbor.example`, `+00 000 0000 000`). There is **no form backend** in this deployment: nothing is submitted, stored or sent, and no response is promised.

Unresolved limitations / 未解决的限制

- Wine and poster artwork is hand-drawn placeholder SVG, not photography; replace before any real use.
- Sprite atlases and the two webfonts were carried over from the earlier in-workspace demo build; their licence records in `ASSET-CREDITS.json` say "demo placeholder" and font licences must be verified before production.
- The canopy sticks to the viewport only on screens ≥1024px wide and ≥620px tall; below that the hero is a normal full-viewport block with the poster, which keeps small screens and address-bar resizing predictable.
- Editing map, commands and stack remain as documented in `README.md` and `AGENTS.md`; this file only records site-specific decisions.
