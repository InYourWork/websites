# Design system / 视觉规范

A dark candlelit gallery hall: near-black charcoal walls, one warm light source per print from directly above, and calm cream typography. Nothing bright or saturated competes with the art.
暗色烛光画廊：近黑炭灰墙面，每张画作仅由正上方一处暖光照亮，配沉静米色字体；除画作外无高饱和元素。

## Colour / 配色 (src/styles/tokens.css)

| Token | Value | Role / 作用 |
| --- | --- | --- |
| `--wall` | `#2C2933` | page/base charcoal / 页面底色 |
| scene bg/fog | `#26232C` (fog 10–46) | hall depth haze / 纵深雾 |
| `--ink` | `#F2ECE2` | warm cream text / 暖米正文 |
| `--mat` / frame | `#B8893E` | gold frame + mat | 金框与卡纸 |
| glow | `rgba(255,196,120,α)` | candlelight (additive) | 烛光（加色） |
| `--chip-on` | `#F3B562` | active option / 选中项 |
| `--page` `--band` `--drawer` | `#231F29 / #2A2631 / #34303D` | product surfaces / 商品层 |

## Type / 字体

- Display: **Oswald** (condensed) for headings, headline, buttons. 标题用 Oswald 窄体。
- Body/labels: **Newsreader** serif; italic for artist/edition lines. 正文 Newsreader 衬线，斜体用于作者/版本。
- UI meta: **DM Mono** for prices, hints, chips, captions. 价格/提示/标签用 DM Mono。

## Geometry / 几何 (src/data/gallery.ts)

- Outer ring `R=18`, inner pillar `RIN=12.2`, height `H=6.2`; prints `PW×PH ≈ 1.36×1.83` at `PY=1.95`.
  外圈 R=18、内柱 RIN=12.2、层高 H=6.2；画幅约 1.36×1.83，中心高 1.95。
- 36 outer + 24 inner frame groups, `STEP = 2π/36`; each print clones the 3×3 contact sheet via repeat/offset.
  外 36 内 24 组画框，步进 2π/36；每幅用 repeat/offset 克隆 3×3 共享贴图（永不切片）。

## Light & motion / 光照与动效

- Per-print top halo: elliptical vertical-masked glow on an additive plane bent to the wall curve. Frame casts a soft floor shadow.
  每幅顶部光晕：贴合墙面的椭圆加色发光面（垂直遮罩自上而下衰减）；画框投柔和地面阴影。
- Camera walk eases exponentially toward target; focus/step-back use per-component eased glides; opening a print navigates to its statically generated detail page.
  走动朝目标指数缓动；聚焦/后退用分量缓动；打开画作进入静态生成的详情页。
- Intro: a dolly settle + line-mask reveal of nav/captions once the artwork is ready; fonts do not block reveal.
  入场：贴图就绪后的推镜落位，字体不阻塞展示 + 文字遮罩揭示。
- `prefers-reduced-motion`: disable intro, glide and flyer; jump instantly.
  减弱动效时禁用入场/缓动/飞行，直接跳转。

## Responsive / 响应式

- Fluid `--u`/`--w` scale units against a 1440×900 design box; a compact single-column layout kicks in for small/landscape-short viewports.
  以 1440×900 为基准用 `--u`/`--w` 流式缩放；小屏或矮横屏切换为紧凑单列。

## Commerce SDK / 电商层

- Buying flows are decoupled from the backend through `src/commerce/`: a `CommerceProvider` contract with pluggable adapters (`local` demo; incomplete `shopify` integration is disabled). See `README.md`.
  下单流程经 `src/commerce/` 与后端解耦：`CommerceProvider` 契约 + 可插拔适配器（`local` 演示，`shopify` 接入尚未完成）。详见 `README.md`。
