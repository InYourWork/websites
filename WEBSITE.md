# Wisteria 紫藤花园 — site handoff

Confirmed requirements / 已确认的需求

- Brand: **Wisteria / 紫藤花园**, a **fictional** cultural-tourism and horticulture theme: century-old wisteria cultivation, garden design, and flower-season tourism. Simplified Chinese is the primary language (`zh-CN` is the default locale and uses the root path; `en-US` lives under `en/`).
- Structure comes from the `company` template: home page, one collection plus detail pages, and extra content pages. Navigation: 首页 / 花园故事 / 紫藤业务 / 园区体验 / 花期预约 / 联系.
- Storybook upgrade / 绘本化升级: the four content pages (story, vineyard, visit, projects) now lead with full-bleed wisteria photographs under a soft gradient scrim, with Ken-Burns breathing, scroll parallax, illustrated zigzag story acts, a self-drawing vine timeline, a blurred-corridor quote with drifting petals, and site-wide scroll-reveal. Images are stock photography, not the brand's real premises; captions stay general. All motion respects `prefers-reduced-motion`.
- Template reuse: pages are registered in `src/pages/registry.json` (`projects/`, `story/`, `vineyard/`, `visit/`, `booking/`) and rendered by the existing section components. The template's `work` records carry project cases, `services` carries the five business lines, and `process` carries the six-step cultivation journey — the data contract in `src/content/types.ts` was extended, not rewritten.
- First screen: the vanilla WebGL point-cloud wisteria engine (unchanged); interactions kept: cursor push and brightening, scroll-driven fly-through, hover burst and re-assembly, 2D petal layer, toggleable ambience.
- Mouse cursor effects (v39): the entire custom cursor system is removed — `src/hero/cursor-fx.ts` is
  deleted, its import / `cursorRef` / lifecycle `useEffect` in `src/sections/CanopyHero.tsx` are gone, and the
  `.hero-cursor-*` / `.hero-ripple` rules plus the hero `cursor: none` overrides are stripped from
  `src/styles/canopy.css`. The hero now shows the native cursor; the wisteria engine's own pointer response
  in `src/canopy/engine.js` is untouched.
  鼠标特效（v39）：整套自定义光标已移除——删除 `src/hero/cursor-fx.ts`、CanopyHero 中的 import/`cursorRef`/生命周期
  `useEffect`，并清理 canopy.css 里的 `.hero-cursor-*`/`.hero-ripple` 规则与 hero `cursor: none`。hero 恢复原生光标，
  花廊引擎自身的指针响应（engine.js）不受影响。
- Mobile navigation (v36): under 820px the canopy bar collapses to a hamburger that opens a
  top drawer (`canopy-drawer` in `src/sections/CanopyHero.tsx`) containing every nav entry,
  the three language options, the sound control and the primary action. Background scroll is
  locked, Esc / scrim / close dismiss it, touch targets are >= 44px and reduced-motion drops the
  slide. The `Header` component keeps its own hamburger for the other pages.
  移动端导航（v36）：820px 以下悬浮栏收敛为汉堡按钮，展开顶部抽屉，内含全部导航项、
  三语切换、声音开关与主行动按钮；锁定背景滚动，Esc / 遮罩 / 关闭按钮可收起，触控目标 >= 44px，
  reduced-motion 下取消大幅动画。其他页面仍使用 Header 自带的汉堡导航。
- Music layer (v39): the user's finished track (uploaded `canopy-ambient.mp3`, 1,730,891 bytes) is now
  shipped as `media/bgm.mp3` in the project source root and served same-origin; the old placeholder bytes
  were replaced in place, so `src/hero/bgm.ts` (`BGM_URL = "./media/bgm.mp3"`) is unchanged and the sound
  button plays / loops it after the first gesture while the corner slider sets volume. It is layered over the
  very quiet non-tonal wind bed from `src/canopy/sound.js` — two layers (finished music + wind ambience),
  matching the reference page. No synthesised syllables or chimes.
  音乐层（v39）：用户上传的成品 `canopy-ambient.mp3`（1,730,891 字节）已作为源码根 `media/bgm.mp3` 接入并同源可取；
  原地替换旧占位字节，`src/hero/bgm.ts`（`BGM_URL = "./media/bgm.mp3"`）无需改动，声音按钮首次手势后起播/循环、角落
  滑块调音量，叠加在 `src/canopy/sound.js` 极轻的非调性风声底床之上（成品音乐 + 风声两层，与参考页一致）。
- Interface copy: `hero.envSound`, `hero.bgmLabel` and `hero.volumeLabel` drive the sound UI. The
  v36 `hero.bgmPending` (“音乐待接入”) key is kept in `src/content/types.ts` and all three locales for
  shape parity but is **no longer rendered** — with the finished track live, the corner sound button
  `title` and the drawer hint now show `hero.bgmLabel`.
  界面文案：声音 UI 由 `hero.envSound`/`hero.bgmLabel`/`hero.volumeLabel` 驱动。`hero.bgmPending` 键为保持三语
  结构一致仍保留在 types.ts 与三语 JSON，但不再渲染；音乐上线后角落按钮 title 与抽屉提示改用 `hero.bgmLabel`。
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
