# Wisteria 紫藤花园 — site handoff

Confirmed requirements / 已确认的需求

- Brand: **Wisteria / 紫藤花园**, a **fictional** cultural-tourism and horticulture theme: century-old wisteria cultivation, garden design, and flower-season tourism. Simplified Chinese is the primary language (`zh-CN` is the default locale and uses the root path; `en-US` lives under `en/`).
- Structure comes from the `company` template: home page, one collection plus detail pages, and extra content pages. Navigation: 首页 / 花园故事 / 紫藤业务 / 园区体验 / 花期预约 / 联系.
- Storybook upgrade / 绘本化升级: the four content pages (story, vineyard, visit, projects) now lead with full-bleed wisteria photographs under a soft gradient scrim, with Ken-Burns breathing, scroll parallax, illustrated zigzag story acts, a self-drawing vine timeline, a blurred-corridor quote with drifting petals, and site-wide scroll-reveal. Images are stock photography, not the brand's real premises; captions stay general. All motion respects `prefers-reduced-motion`.
- Template reuse: pages are registered in `src/pages/registry.json` (`projects/`, `story/`, `vineyard/`, `visit/`, `booking/`) and rendered by the existing section components. The template's `work` records carry project cases, `services` carries the five business lines, and `process` carries the six-step cultivation journey — the data contract in `src/content/types.ts` was extended, not rewritten.
- First screen: the vanilla WebGL point-cloud wisteria engine (unchanged); interactions kept: cursor push and brightening, scroll-driven fly-through, hover burst and re-assembly, 2D petal layer, toggleable ambience.
- Runtime asset policy: **no external requests**. Fonts (Antonio, Manrope) are inlined as data URIs at the top of `src/styles/canopy.css`; sprite atlases load same-origin.
- Degradation: `prefers-reduced-motion: reduce` and missing WebGL both show the static pergola poster.
- Preview only: no publication, no version switch.

Prohibited claims / 禁止编造

- No real operating facts: prices, yields, awards, certifications or sales channels must not be invented. Every case, zone, experience, hour, address, phone and email is labelled 示例 / sample.
- Contact values in `src/content/business.json` are obvious placeholders (`hello@wisteria-garden.example`, `+00 000 0000 000`). There is **no form backend** in this deployment: nothing is submitted, stored or sent, and no response is promised.

Unresolved limitations / 未解决的限制

- Project artwork is now real wisteria stock photography (Pexels, see `public/images/CREDITS.md` and `ASSET-CREDITS.json`); the earlier grape-era placeholder SVGs were removed. Photography is illustrative, not the fictional brand's actual team, products or premises.
- All operational data (area, vine counts, visitor numbers) are fictional demo placeholders.
- Editing map, commands and stack remain as documented in `README.md` and `AGENTS.md`; this file only records site-specific decisions.
