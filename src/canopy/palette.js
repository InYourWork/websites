/* Canopy palette, geometry and deterministic noise helpers. / 花廊配色、几何与确定性噪声工具。 */

export const PALETTE = {
  // Lilac wisteria / 淡紫紫藤
  lilac: "#9C7BE0",
  lilacLight: "#DCC8FF",
  violet: "#6E4FC8",
  // Rose and pink blossoms / 玫瑰与粉花
  rose: "#D8466E",
  pink: "#FF7FB0",
  pinkLight: "#FFC2DE",
  // Peach grapes / 蜜桃色葡萄
  peach: "#F0A060",
  peachLight: "#FFD8A8",
  // Foliage, no green / 叶色（不含绿色）
  wine: "#762648",
  bronze: "#703E28",
  plum: "#4E2860",
  // Reference-measured dominant hues / 由参考录屏取样的主色
  magenta: "#E8489E",
  magentaDeep: "#C21F7E",
  gold: "#FFB347",
  goldHot: "#FFD98A",
  // Sparkles / 暖白微光
  sparkle: "#FFE0C0",
};

/* Petal colour pairs, deep -> light, used by the petal layer. / 花瓣图层使用的深浅配色。 */
export const PETAL_COLORS = [
  ["#c93a7c", "#ffc2de"],
  ["#d8466e", "#ffd0d9"],
  ["#7c4ad0", "#e0cbff"],
  ["#e2804a", "#ffdcb4"],
  ["#b0378f", "#ffb3e0"],
];

export const clamp = (value, low, high) => Math.min(Math.max(value, low), high);

export const lerp = (a, b, t) => a + (b - a) * t;

export const smoothstep = (t) => t * t * (3 - 2 * t);

/* Frame-rate independent easing toward a target; rate is per second. / 与帧率无关的目标缓动，速率单位为每秒。 */
export const easeTo = (current, target, rate, dt) =>
  current + (target - current) * clamp(1 - Math.exp(-rate * dt), 0, 1);

/* Deterministic 32-bit PRNG so every reload builds the same canopy.
   确定性伪随机数：每次加载生成同一套花幕。 */
export function rng(seed) {
  let state = seed >>> 0 || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}

const hash2 = (x, y, seed) => {
  let h = (x * 374761393 + y * 668265263 + seed * 1274126177) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

/* Smooth value noise, bilinear over an integer lattice. / 在整数网格上进行双线性插值的平滑值噪声。 */
export function valueNoise(x, y, seed = 7) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, seed);
  const b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed);
  const d = hash2(xi + 1, yi + 1, seed);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}

/* Fractal Brownian motion, four octaves. / 四层分形布朗运动。 */
export function fbm(x, y, seed = 7) {
  let total = 0;
  let amplitude = 0.5;
  let frequency = 1;
  for (let octave = 0; octave < 4; octave += 1) {
    total +=
      valueNoise(x * frequency, y * frequency, seed + octave * 31) * amplitude;
    amplitude *= 0.5;
    frequency *= 2.03;
  }
  return total / 0.9375;
}

/* Depth-tiled value noise: the lattice's y index is folded into an integer
   period so the field is exactly seamless when the corridor wraps at DEPTH.
   沿深度平铺的值噪声：格点 y 按整数周期取模，使花盖在 DEPTH 回绕处严格无缝。 */
export function valueNoiseTiledY(x, y, period, seed = 7) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const y0 = ((yi % period) + period) % period;
  const y1 = (y0 + 1) % period;
  const a = hash2(xi, y0, seed);
  const b = hash2(xi + 1, y0, seed);
  const c = hash2(xi, y1, seed);
  const d = hash2(xi + 1, y1, seed);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}

/* fBm whose y axis repeats exactly every `period` units (octave frequencies are
   integers so the tiling stays seamless). Used for the canopy terrain so the
   flower cover no longer jumps at the loop seam. 沿 y 严格以 period 重复的 fBm
   （八度频率取整数以保证平铺无缝），用于花廊地形，消除循环接缝处的突变。 */
export function fbmTiledY(x, y, period, seed = 7) {
  let total = 0;
  let amplitude = 0.5;
  let frequency = 1;
  for (let octave = 0; octave < 4; octave += 1) {
    total +=
      valueNoiseTiledY(
        x * frequency,
        y * frequency,
        Math.max(1, Math.round(period * frequency)),
        seed + octave * 31,
      ) * amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }
  return total / 0.9375;
}

/* u is normalised across the valley, z is depth along the camera path.
   A single profile drives both the flower floor and the camera lane, so the
   fly-through always stays inside the arch instead of running through petals.
   同一条曲线同时定义花谷地面与相机通道，穿越时始终位于拱形内部。
   Periodicity: every z frequency is an exact harmonic of 2π/DEPTH, so path and
   lane repeat in lockstep with the shader's depth wrapping and the endless
   fly-through never seams. 所有 z 频率都是 2π/DEPTH 的整数倍，路径与通道随着色器
   的深度回绕严格同步，无限穿越不会出现接缝。
   DEPTH is exported as the single source of truth for the loop period: the
   engine's wrap band and these path frequencies MUST share it, otherwise the
   camera jumps when a tile wraps. 循环周期以导出的 DEPTH 为单一真源：引擎的
   回绕带与此处路径频率必须共用，否则瓦片回绕时相机会跳变。 */
export const DEPTH = 132;
const OMEGA = (2 * Math.PI) / DEPTH;

export function floorY(u, z) {
  const across = 1 - 0.86 * Math.pow(clamp(Math.abs(u), 0, 1.25), 1.25);
  const swell =
    0.1 * Math.sin(z * OMEGA * 3 + u * 1.7) + 0.06 * Math.sin(z * OMEGA - u);
  return -(0.74 * across + swell);
}

export const pathY = (z) => floorY(0, z) + 0.3;

export const pathX = (z) =>
  0.17 * Math.sin(z * OMEGA * 2) + 0.07 * Math.sin(z * OMEGA + 1.3);
