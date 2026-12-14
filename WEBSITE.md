# WEBSITE.md — Site brief

OVERRAND — an independent, motion-first brand concept study built on the brand
template with React, TypeScript and Vite. OVERRAND is a fictional electric
off-road marque invented for this study; every name, model, figure and image is
original demonstration content, not derived from or affiliated with any real
manufacturer.
OVERRAND——基于 brand 模板的动效优先品牌概念研究。OVERRAND 是为本研究虚构的纯电越野品牌，所有名称、车型、数据与图像均为原创演示内容，与任何真实厂商无关联。

## Intent
- Showcase explosive scroll motion: character-split titles, parallax, a pinned
  horizontal archive band, clip-path wipe reveals, dual-speed marquees, animated
  counters, magnetic buttons, a trailing custom cursor and a film-grain layer.
- Present a fictional lineup (Wayfarer / Basalt) and an invented heritage story.

## Boundaries
- Fictional brand: no real company, product, dealer or announcement.
- No reservations, orders, checkout. The Contact capture is a prototype wired to
  the SDK seam: while `business.sdk.enabled` is false nothing is sent, stored or
  promised (input lives only in component state for the session).
  联系采集是接到 SDK 接缝的原型：`business.sdk.enabled` 为 false 时不发送、不留存、
  不承诺（输入仅存活于本会话组件状态）。
- Figures shown are illustrative concept targets (see footnote ¹), not specs.
- Photography is AI-generated demonstration artwork (ASSET-CREDITS.json).

## Backend SDK seam
- `src/integrations/` is the single place to plug in a real backend SDK later
  without editing sections. Contract + registry: `sdk.js` / `sdk.d.ts`; React
  access via `SdkProvider.tsx` (`useSdk`, `useTrack`).
  `src/integrations/` 是后续接入真实后端 SDK 的唯一位置，无需改区块。
- Wire-up methods and a reference implementation are documented in
  `src/integrations/README.md`. Enable with `business.sdk.enabled = true` once a
  `BackendSdk` (isBackend: true) is attached. Behavior covered by
  `tests/integration.test.mjs`.

## Sections
Hero → Marquee → Manifesto → Heritage → Archive (pinned) → Marquee → Stats →
Collections (Wayfarer/Basalt) → Story teaser → Contact → Footer.
