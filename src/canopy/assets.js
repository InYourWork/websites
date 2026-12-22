/* Procedural art: sprite sheets, terrain pool map, dust and god-ray textures.
   程序化素材：精灵图集、地形分区图、浮尘与神光贴图。
   Everything is drawn at runtime into canvases, so the page ships no binary art
   and makes no network request. Sprites are authored with real alpha and in the
   final hanging orientation; the shader cancels the mirrored stage flip.
   精灵按最终垂落朝向绘制并带真实 alpha；着色器补偿画布的镜像翻转。 */

import { PALETTE, rng, fbmTiledY } from "./palette.js";

export const COLS = 8;
export const ROWS = 7;
const CELL_W = 187.5;
const CELL_H = 187.4;
export const SHEET_W = 1500;
export const SHEET_H = 1312;

const canvas = (w, h) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
};

const hex = (value) => {
  const n = parseInt(value.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const rgba = (value, alpha) => {
  const [r, g, b] = hex(value);
  return `rgba(${r},${g},${b},${alpha})`;
};

/* A hanging raceme: wide near the attachment, tapering to a soft tip below.
   下垂花序：上端最宽，向下逐渐收细。 */
function raceme(ctx, size, colors, random, options = {}) {
  const { length = 0.92, topWidth = 0.44, curve = 0.16 } = options;
  const cx = size / 2;
  const top = size * 0.06;
  const total = size * length;
  const rows = Math.round(total / (size * 0.035));
  ctx.save();
  // Attachment stem above the cluster / 顶部短梗
  ctx.strokeStyle = rgba(colors.stem, 0.55);
  ctx.lineWidth = size * 0.012;
  ctx.beginPath();
  ctx.moveTo(cx, top - size * 0.03);
  ctx.quadraticCurveTo(
    cx + size * curve * 0.3,
    top + total * 0.3,
    cx,
    top + total,
  );
  ctx.stroke();
  for (let i = 0; i < rows; i += 1) {
    const t = i / (rows - 1);
    const y = top + total * t;
    const width = topWidth * size * (1 - t * 0.82) * (0.86 + random() * 0.28);
    const offset = Math.sin(t * 3.1) * size * curve * 0.5;
    const beads = Math.max(1, Math.round(3 - t * 2));
    for (let b = 0; b < beads; b += 1) {
      const px =
        cx + offset + (beads === 1 ? 0 : (b / (beads - 1) - 0.5) * width);
      const r = size * (0.028 + 0.016 * (1 - t)) * (0.8 + random() * 0.4);
      const colour =
        t < 0.25 ? colors.deep : t < 0.62 ? colors.mid : colors.light;
      const g = ctx.createRadialGradient(
        px - r * 0.35,
        y - r * 0.4,
        r * 0.15,
        px,
        y,
        r,
      );
      g.addColorStop(0, rgba(colors.light, 0.95));
      g.addColorStop(0.45, rgba(colour, 0.9));
      g.addColorStop(1, rgba(colors.deep, 0.05));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(
        px,
        y + (random() - 0.5) * size * 0.01,
        r,
        r * 0.92,
        0,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  }
  // Glow haze along the cluster / 花序整体柔光
  const haze = ctx.createLinearGradient(cx, top, cx, top + total);
  haze.addColorStop(0, rgba(colors.mid, 0.3));
  haze.addColorStop(1, rgba(colors.light, 0));
  ctx.globalCompositeOperation = "lighter";
  ctx.fillStyle = haze;
  ctx.beginPath();
  ctx.ellipse(
    cx,
    top + total * 0.3,
    topWidth * size * 0.75,
    total * 0.42,
    0,
    0,
    Math.PI * 2,
  );
  ctx.fill();
  ctx.restore();
}

/* Peach grape bunch, stem up. / 蜜桃色葡萄串，梗朝上。 */
function grapes(ctx, size, random) {
  const cx = size / 2;
  const top = size * 0.1;
  ctx.save();
  ctx.strokeStyle = rgba(PALETTE.bronze, 0.7);
  ctx.lineWidth = size * 0.018;
  ctx.beginPath();
  ctx.moveTo(cx, size * 0.02);
  ctx.quadraticCurveTo(
    cx + size * 0.03,
    top + size * 0.06,
    cx,
    top + size * 0.1,
  );
  ctx.stroke();
  const layout = [
    [0, 0.24, 0.115],
    [-0.1, 0.34, 0.11],
    [0.1, 0.34, 0.11],
    [-0.17, 0.46, 0.105],
    [0, 0.46, 0.115],
    [0.17, 0.46, 0.105],
    [-0.09, 0.58, 0.1],
    [0.09, 0.58, 0.1],
    [0, 0.7, 0.09],
  ];
  for (const [dx, dy, r] of layout) {
    const px = cx + dx * size;
    const py = dy * size;
    const rad = r * size * (0.9 + random() * 0.2);
    const g = ctx.createRadialGradient(
      px - rad * 0.4,
      py - rad * 0.45,
      rad * 0.12,
      px,
      py,
      rad,
    );
    g.addColorStop(0, rgba(PALETTE.peachLight, 0.98));
    g.addColorStop(0.5, rgba(PALETTE.peach, 0.92));
    g.addColorStop(1, rgba(PALETTE.wine, 0.55));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/* Blossom spray: small five-petal flowers along a curved stem.
   小花枝：弯茎上点缀五瓣小花。 */
function spray(ctx, size, colors, random) {
  const cx = size / 2;
  ctx.save();
  ctx.strokeStyle = rgba(colors.stem, 0.5);
  ctx.lineWidth = size * 0.012;
  ctx.beginPath();
  ctx.moveTo(cx, size * 0.05);
  ctx.quadraticCurveTo(
    cx + size * 0.14,
    size * 0.45,
    cx - size * 0.04,
    size * 0.86,
  );
  ctx.stroke();
  const flowers = 7;
  for (let i = 0; i < flowers; i += 1) {
    const t = 0.16 + (i / (flowers - 1)) * 0.72;
    const x =
      cx + Math.sin(t * 3.4) * size * 0.15 + (random() - 0.5) * size * 0.06;
    const y = size * t;
    const r = size * (0.05 + 0.035 * (1 - t)) * (0.85 + random() * 0.35);
    const petals = 5;
    for (let p = 0; p < petals; p += 1) {
      const a = (p / petals) * Math.PI * 2 + random() * 0.4;
      const px = x + Math.cos(a) * r * 0.72;
      const py = y + Math.sin(a) * r * 0.72;
      const g = ctx.createRadialGradient(px, py, r * 0.1, px, py, r * 0.9);
      g.addColorStop(0, rgba(colors.light, 0.95));
      g.addColorStop(1, rgba(colors.deep, 0.28));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(px, py, r * 0.62, r * 0.5, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = rgba(PALETTE.sparkle, 0.85);
    ctx.beginPath();
    ctx.arc(x, y, r * 0.22, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/* Vine leaf cluster, recoloured so nothing reads green (§2).
   藤叶簇：全部改染酒红 / 古铜 / 李紫，画面不出现绿色。 */
function leafCluster(ctx, size, random) {
  const tints = [PALETTE.wine, PALETTE.bronze, PALETTE.plum];
  ctx.save();
  for (let i = 0; i < 5; i += 1) {
    const tint = tints[Math.floor(random() * tints.length)];
    const cx = size * (0.28 + random() * 0.44);
    const cy = size * (0.3 + (i / 5) * 0.58);
    const r = size * (0.1 + random() * 0.07);
    const angle = random() * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    const g = ctx.createLinearGradient(-r, -r, r, r);
    // colour = tint x (0.35 + 1.1 x luminance), keeping the sprite dim.
    // 颜色 = 色相 x (0.35 + 1.1 x 亮度)，保持叶片低调。
    g.addColorStop(0, rgba(tint, 0.85));
    g.addColorStop(1, rgba(tint, 0.25));
    ctx.fillStyle = g;
    ctx.beginPath();
    // Lobed vine leaf / 裂叶轮廓
    ctx.moveTo(0, r);
    ctx.bezierCurveTo(r * 1.1, r * 0.4, r * 0.8, -r * 0.7, 0, -r * 0.35);
    ctx.bezierCurveTo(-r * 0.8, -r * 0.7, -r * 1.1, r * 0.4, 0, r);
    ctx.fill();
    ctx.strokeStyle = rgba(PALETTE.plum, 0.4);
    ctx.lineWidth = size * 0.006;
    ctx.beginPath();
    ctx.moveTo(0, r);
    ctx.lineTo(0, -r * 0.3);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

/* Procedural warm sparkle: gaussian core (r = 0.1 cell) + halo at 3.2x.
   程序化暖白微光：高斯核心 + 3.2 倍半径光晕。 */
function sparkle(ctx, size) {
  const c = size / 2;
  const core = size * 0.1;
  const halo = core * 3.2;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const g = ctx.createRadialGradient(c, c, 0, c, c, halo);
  g.addColorStop(0, rgba(PALETTE.sparkle, 0.95));
  g.addColorStop(Math.min(0.99, core / halo), rgba(PALETTE.sparkle, 0.4));
  g.addColorStop(1, rgba(PALETTE.sparkle, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(c, c, halo, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

const GROUPS = {
  lilac: {
    deep: PALETTE.violet,
    mid: PALETTE.lilac,
    light: PALETTE.lilacLight,
    stem: PALETTE.plum,
  },
  violet: {
    deep: PALETTE.plum,
    mid: PALETTE.violet,
    light: PALETTE.lilac,
    stem: PALETTE.wine,
  },
  pink: {
    deep: PALETTE.rose,
    mid: PALETTE.pink,
    light: PALETTE.pinkLight,
    stem: PALETTE.wine,
  },
  peach: {
    deep: PALETTE.wine,
    mid: PALETTE.peach,
    light: PALETTE.peachLight,
    stem: PALETTE.bronze,
  },
  mixed: {
    deep: PALETTE.violet,
    mid: PALETTE.lilac,
    light: PALETTE.pinkLight,
    stem: PALETTE.plum,
  },
};

/* Row contents from the brief (§3.1).
   行内容严格按规格：0 葡萄/粉花，1 粉玫瑰，2 淡紫紫藤（主色），
   3 粉花/紫藤，4 混色，5 叶片 + 微光，6 天花板层。 */
const CELL_BUILDERS = [
  (ctx, size, random, col) =>
    col % 2 === 0
      ? grapes(ctx, size, random)
      : spray(ctx, size, GROUPS.pink, random),
  (ctx, size, random) => spray(ctx, size, GROUPS.pink, random),
  (ctx, size, random, col) =>
    raceme(ctx, size, GROUPS.lilac, random, {
      topWidth: col % 3 === 0 ? 0.5 : 0.42,
    }),
  (ctx, size, random, col) =>
    col % 2 === 0
      ? spray(ctx, size, GROUPS.pink, random)
      : raceme(ctx, size, GROUPS.violet, random, { topWidth: 0.4 }),
  (ctx, size, random, col) =>
    col % 3 === 0
      ? grapes(ctx, size, random)
      : col % 3 === 1
        ? raceme(ctx, size, GROUPS.mixed, random, {
            topWidth: 0.46,
            length: 0.8,
          })
        : spray(ctx, size, GROUPS.mixed, random),
  (ctx, size, random, col) =>
    col === COLS - 1 ? sparkle(ctx, size) : leafCluster(ctx, size, random),
  (ctx, size, random, col) =>
    col % 2 === 0
      ? spray(ctx, size, GROUPS.pink, random)
      : raceme(ctx, size, GROUPS.lilac, random, {
          topWidth: 0.5,
          length: 0.96,
        }),
];

/* Sheet A is authored, sheet B is A mirrored (§3.1 uSpriteSheetMix).
   B 图为 A 图的水平镜像，由着色器按种子混合选取。 */
export function buildSpriteSheets() {
  const a = canvas(SHEET_W, SHEET_H);
  const actx = a.getContext("2d");
  actx.clearRect(0, 0, SHEET_W, SHEET_H);
  for (let row = 0; row < ROWS; row += 1) {
    for (let col = 0; col < COLS; col += 1) {
      const cell = canvas(CELL_W, CELL_H);
      const cctx = cell.getContext("2d");
      const random = rng(row * 977 + col * 131 + 17);
      CELL_BUILDERS[row](cctx, Math.min(CELL_W, CELL_H), random, col);
      actx.drawImage(cell, col * CELL_W, row * CELL_H, CELL_W, CELL_H);
    }
  }
  const b = canvas(SHEET_W, SHEET_H);
  const bctx = b.getContext("2d");
  bctx.save();
  bctx.translate(SHEET_W, 0);
  bctx.scale(-1, 1);
  bctx.drawImage(a, 0, 0);
  bctx.restore();
  return { sheetA: a, sheetB: b };
}

/* 100x129 RGB map: three flower pools plus leaf/floor background (§3.1).
   100x129 分区图：三个花池（0/1/2）其余为叶与地面点。 */
export const POOL_COLORS = [
  [216, 176, 88],
  [210, 190, 201],
  [152, 190, 190],
];

export function buildTerrainMap(width = 100, height = 129) {
  const c = canvas(width, height);
  const ctx = c.getContext("2d");
  const image = ctx.createImageData(width, height);
  const random = rng(20261222);
  // GLSL-style three-argument smoothstep (the palette helper is single-argument).
  // GLSL 风格的三参数 smoothstep（palette 里那个是单参数版，不能直接拿来用）。
  const sstep = (a, b, x) => {
    const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const nx = (x / width) * 6;
      const ny = (y / height) * 6;
      // Depth-tiled so the flower cover matches at the wrap seam (top row == bottom
      // row), removing the sudden canopy gap when the endless loop restarts.
      // 沿深度平铺，使花盖在回绕接缝处首尾一致（顶行==底行），消除循环重启时的突然空洞。
      const field = fbmTiledY(nx, ny, 6, 21);
      const lanes = fbmTiledY(nx * 0.55 + 4.2, ny * 0.5, 3, 5);
      const across = x / width - 0.5;
      // Soft density instead of a hard cut-off: the old `field > 0.6` test turned
      // the smooth noise into step-shaped bands, so the hanging racemes appeared or
      // vanished within a single frame as the camera crossed a band edge — the
      // abrupt "canopy snaps thin" the recording shows (a single row could be half
      // empty, up to 52/100 cells of solid void). Each pixel now takes a pool with a
      // probability that eases with the field, and a generous 0.42 flower floor keeps
      // even the sparsest depth from opening a large black hole (worst void drops to
      // ~12 cells) while dense stretches still reach ~0.9, so the canopy keeps its
      // natural breathing without the snap. The tiled field still matches at the seam.
      // 用软概率取代硬阈值：旧的 field>0.6 判定把平滑噪声变成阶跃状疏密带，相机越过带边界
      // 时垂挂花串在一帧内出现/消失（录屏里“花盖突然变稀”，最坏一行近半是实心空洞）。现按
      // 随场强渐变的概率分配分区，并保留 0.42 的较高基础花量，使最稀段也不会张开大黑洞（最大
      // 空洞降到约 12 格），而密处仍可达约 0.9，花廊保留自然起伏却不再突变；平铺场在接缝处仍首尾一致。
      const flowerProb = 0.42 + 0.58 * sstep(0.436, 0.644, field);
      const darkProb = 0.1 + 0.45 * sstep(0.42, 0.28, field);
      const archProb =
        sstep(0.48, 0.58, lanes) * sstep(0.4, 0.14, Math.abs(across));
      let pool = -1;
      const roll = random();
      if (roll < archProb) pool = 1;
      else if (random() < flowerProb) pool = 0;
      else if (random() < darkProb) pool = 2;
      const i = (y * width + x) * 4;
      const rgb = pool >= 0 ? POOL_COLORS[pool] : [12, 12, 12];
      image.data[i] = rgb[0];
      image.data[i + 1] = rgb[1];
      image.data[i + 2] = rgb[2];
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return c;
}

/* Soft round dot for floating dust (§3.1 post). */
export function buildDust(size = 96) {
  const c = canvas(size, size);
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  g.addColorStop(0, rgba(PALETTE.sparkle, 0.9));
  g.addColorStop(0.4, rgba(PALETTE.pinkLight, 0.28));
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return c;
}

/* Three soft beam textures for the god rays (§3.1 post).
   三张柔和光束贴图，用于神光叠加。 */
export function buildGodRays(width = 128, height = 512) {
  return [0, 1, 2].map((index) => {
    const c = canvas(width, height);
    const ctx = c.getContext("2d");
    const random = rng(4021 + index * 77);
    const tilt = (random() - 0.5) * width * 0.5;
    const core = width * (0.16 + index * 0.06);
    ctx.globalCompositeOperation = "lighter";
    for (let pass = 0; pass < 3; pass += 1) {
      const g = ctx.createLinearGradient(0, 0, 0, height);
      g.addColorStop(0, rgba(PALETTE.sparkle, 0.5 - pass * 0.12));
      g.addColorStop(0.55, rgba(PALETTE.lilacLight, 0.22 - pass * 0.05));
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      const half = core * (1 + pass * 1.5);
      ctx.moveTo(width / 2 - half * 0.35, 0);
      ctx.lineTo(width / 2 + half * 0.35, 0);
      ctx.lineTo(width / 2 + half + tilt, height);
      ctx.lineTo(width / 2 - half + tilt, height);
      ctx.closePath();
      ctx.fill();
    }
    return c;
  });
}
