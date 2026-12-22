/* Lilac Arbor canopy engine: a WebGL point-cloud valley rendered upside down so it
   reads as a hanging wisteria canopy, with cursor push and glow, virtual scroll
   fly-through, idle forward drift, arrow-hover dispersal, and a bloom / split /
   vignette / god-ray / grain post chain.
   No third-party renderer is used so the demo stays dependency-free and offline; the
   point model, uniform names and motion follow the brief (§3).
   自建 WebGL 点云引擎（无第三方库，保证零网络请求）：粒子花谷上下镜像成垂落花廊，
   支持光标推挤增亮、虚拟滚动穿越、待机前移、按钮悬停爆散，以及 bloom / 色差 /
   暗角 / 神光 / 颗粒后期。规格常量名保留，尺度换算见注释。 */

import {
  PALETTE,
  DEPTH,
  clamp,
  floorY,
  lerp,
  pathX,
  pathY,
  rng,
  smoothstep,
} from "./palette.js";
import { POOL_COLORS } from "./assets.js";

/* World scale. The brief's camera near 10 / far 77 are kept, so fog and sprite
   constants stay in the same unit range.
   世界尺度沿用规格的相机近远平面（10/77），雾与精灵常量可直接使用。 */
/* DEPTH (the loop period) comes from palette.js as the single source of truth,
   shared with the path frequencies so wrap and lane never desync. A longer
   DEPTH means the corridor takes many more wheel notches before it repeats.
   循环周期 DEPTH 由 palette.js 统一导出，与路径频率同源，回绕与弯道不会错拍。
   DEPTH 越大，花廊要走很多格滚轮才会重复一次。 */
/* BACK keeps a margin of corridor behind the camera inside the wrap band, so
   points slide past the viewer instead of popping at the near plane.
   BACK 为相机身后保留一段回绕带，花簇从视野后方滑出而不是在近裁剪面闪现。 */
const BACK = 10;
const ENTRY_Z = 22;
const HALF_WIDTH = 15;
const HEIGHT = 9;
const CEILING_HANG = 6;
const FOG_NEAR = 10;
const FOG_FAR = 86;
/* The brief's uFlowerBaseScale 3853 / uLeavesBaseScale 2500 are pixel constants for
   its reference canvas; viewportScale converts them to this canvas and depth range.
   规格的 baseScale 是其参考画布下的像素常量，viewportScale 负责换算到本场景尺度。 */
const SCALE_TO_PIXELS = 1.02;

/* Scroll feel constants, kept together so sensitivity, easing and the idle crawl
   can be tuned without fighting each other.
   手感常量集中定义：灵敏度、缓动与自动巡航互不干扰。
   WHEEL_TRAVEL：每单位滚轮像素推动多少世界单位（旧值约 0.002，故滑很久才动一点）。
   CAMERA_SMOOTH：相机追随输入的逐帧比例（60fps 基准），越大越跟手。
   IDLE_CRAWL：无操作时自动巡航速度（世界单位/秒），沿用原有的极缓呼吸感。 */
const WHEEL_TRAVEL = 0.028;
const CAMERA_SMOOTH = 0.3;
const IDLE_CRAWL = 0.15;

/* GLSL has no access to the JS world constants, so the ones the shaders use are
   injected as defines. 着色器无法读取 JS 常量，用到的以 #define 注入。
   HEIGHT/FOG_NEAR/FOG_FAR 等在此声明，避免顶点着色器出现未声明标识符。 */
const SHADER_DEFS = `#define HEIGHT ${HEIGHT.toFixed(1)}
#define DEPTH ${DEPTH.toFixed(1)}
#define BACK ${BACK.toFixed(1)}
#define ENTRY_Z ${ENTRY_Z.toFixed(1)}
#define HALF_WIDTH ${HALF_WIDTH.toFixed(1)}
#define FOG_NEAR ${FOG_NEAR.toFixed(1)}
#define FOG_FAR ${FOG_FAR.toFixed(1)}
`;

const VERT = `${SHADER_DEFS}
// Pin both stages to mediump so shared uniforms/varyings have matching precision on
// every GL context (software GL lacks fragment highp).
// 两个阶段统一为 mediump，保证共享 uniform/varying 精度一致（软件 GL 不支持片元 highp）。
precision mediump float;
attribute vec3 aPos;
attribute vec3 aCell;
attribute vec3 aMisc;
attribute vec3 aDisp;
uniform mat4 uProj;
uniform mat4 uView;
uniform vec3 uCamPos;
uniform vec3 uMouseWorld;
uniform float uMouseActive;
uniform float uTime;
uniform float uFlowerBaseScale;
uniform float uLeavesBaseScale;
uniform float uFlowerBloomDistance;
uniform float uLeafGrowDistance;
uniform float uNegativeSpaceDeepness;
uniform float uViewportScale;
uniform float uGrow;
uniform float uDisperse;
uniform float uDisperseSize;
uniform float uDispersionAmount;
uniform vec4 uPalette[8];
varying vec2 vUv;
varying vec2 vSheet;
varying vec3 vTint;
varying float vTintAlpha;
varying float vLeaf;
varying vec3 vGlow;
varying float vFog;
varying float vGrowAnim;
varying float vDisperse;

void main() {
  vec3 p = aPos;
  // Endless fly-through: wrap every point around the camera in DEPTH-sized
   // tiles. The path functions share the same period, so the wrapped world
   // looks identical cycle after cycle and forward travel never ends.
   // 无限穿越：每点相对相机按 DEPTH 为单位回绕；路径函数同周期，
   // 循环间无缝，前行永不停止。
  p.z = uCamPos.z - (mod(uCamPos.z - p.z + BACK, DEPTH) - BACK);
  float seed = aMisc.x;
  float tintIndex = aMisc.y;
  float isFlower = aMisc.z;
  float baseScale = mix(uLeavesBaseScale, uFlowerBaseScale, isFlower);

  // Negative space: a pocket of open dark stays around the camera lane so the
  // headline reads against emptiness instead of blossoms (§3.1, deepness .184).
  // 留白深度：相机通道附近保留空开的暗区，让标题背景保持暗与空。
  float lane = 1.0 - smoothstep(0.0, 6.0, abs(p.x - uCamPos.x));
  float pocket = 1.0 - smoothstep(0.0, 3.6, abs(p.y - uCamPos.y + 0.6));
  p.y -= uNegativeSpaceDeepness * HEIGHT * lane * pocket;

  vec4 mv = uView * vec4(p, 1.0);
  float dist = max(-mv.z, 0.001);

  // Points grow and bloom as the camera approaches, then settle as they pass, so no
  // giant billboard is dumped on the near plane (§3.1).
  // 花簇随相机接近而生长绽放，掠过后回落，避免近处出现巨大贴片。
  float grow = mix(
    1.0 - smoothstep(uLeafGrowDistance * 0.35, uLeafGrowDistance, dist),
    1.0 - smoothstep(uFlowerBloomDistance * 0.3, uFlowerBloomDistance, dist),
    isFlower
  );
  grow *= mix(0.45, 1.0, smoothstep(2.0, 11.0, dist));
  grow *= uGrow;

  // Sway. Flowers never spin, so wisteria always hangs straight down (§3.1).
  // 摆动：花朵不旋转，紫藤只轻微摇曳并保持垂直下垂。
  float growAnim = grow * (1.0 - uDisperse);
  vGrowAnim = aCell.z * growAnim
    + sin(seed * 6.2831 + uTime * (0.4 + seed * 0.5)) * 0.3 * growAnim;
  vDisperse = uDisperse;

  // Cursor push and glow: nearby points drift outward and brighten, carving a
  // glowing hole that follows the pointer (§3.2, strength .5, offset .32).
  // 光标推挤与增亮：附近花簇外推并增亮，形成跟随指针的发光空洞。
  vec3 toCursor = p - uMouseWorld;
  float reach = (1.0 - smoothstep(0.0, 6.0, length(toCursor))) * uMouseActive;
  p += normalize(toCursor + vec3(0.0001)) * reach * (0.5 + 0.32) * 2.4;
  vGlow = vec3(reach * isFlower);

  // Dispersal: every point flies to a scattered position and shrinks to an orb.
  // 爆散：每一点飞向散布位置并收缩为发光散斑。
  p += aDisp * uDisperse * uDispersionAmount;

  mv = uView * vec4(p, 1.0);
  gl_Position = uProj * mv;
  dist = max(-mv.z, 0.001);
  float pixel = baseScale * uViewportScale * mix(grow, uDisperseSize, uDisperse) / dist;
  gl_PointSize = clamp(pixel, 1.0, 520.0);

  vUv = aCell.xy;
  vSheet = vec2(seed, tintIndex);
  // Tints are resolved here (dynamic uniform indexing is only guaranteed in the
  // vertex stage). Leaves and floor take foliage colours, never green.
  // 配色在顶点阶段解析（片元阶段动态索引 uniform 数组不保证被支持）。
  int index = int(clamp(tintIndex, 0.0, 7.0));
  vec4 tint = uPalette[0];
  for (int i = 0; i < 8; i += 1) {
    if (i == index) tint = uPalette[i];
  }
  vTint = tint.rgb;
  vTintAlpha = tint.a;
  vLeaf = step(2.999, tintIndex) * (1.0 - step(5.999, tintIndex));
  vFog = 1.0 - smoothstep(FOG_NEAR, FOG_FAR, dist);
}
`;

const FRAG = `
precision mediump float;
#define CELL_W 0.125
#define CELL_H 0.1425641

uniform sampler2D uSheetA;
uniform sampler2D uSheetB;
uniform float uSpriteSheetMix;
uniform float uSigmoidSteepness;
uniform float uBrightnessOnTouch;
uniform float uFlip;
uniform float uTime;
varying vec2 vUv;
varying vec2 vSheet;
varying vec3 vTint;
varying float vTintAlpha;
varying float vLeaf;
varying vec3 vGlow;
varying float vFog;
varying float vGrowAnim;
varying float vDisperse;

vec4 sampleSheet(sampler2D sheet, vec2 uv, float row, float column) {
  vec2 origin = vec2(column * CELL_W, row * CELL_H);
  return texture2D(sheet, origin + clamp(uv, 0.0, 1.0) * vec2(CELL_W, CELL_H));
}

void main() {
  vec2 local = gl_PointCoord - 0.5;
  local.y *= uFlip;
  float s = sin(vGrowAnim);
  float c = cos(vGrowAnim);
  vec2 rotated = vec2(c * local.x - s * local.y, s * local.x + c * local.y) + 0.5;
  if (rotated.x < 0.0 || rotated.x > 1.0 || rotated.y < 0.0 || rotated.y > 1.0) discard;

  float seed = vSheet.x;
  float tintIndex = vSheet.y;
  float row = floor(vUv.x);
  float column = floor(vUv.y);
  vec4 a = sampleSheet(uSheetA, rotated, row, column);
  vec4 b = sampleSheet(uSheetB, rotated, row, column);
  // Sheet B is A mirrored; a sigmoid over the point seed mixes the two (§3.1).
  // B 图为 A 的水平镜像，按点种子经 sigmoid 混合选取。
  float pick = 1.0 / (1.0 + exp(-uSigmoidSteepness * (seed - uSpriteSheetMix)));
  vec4 sprite = mix(a, b, pick);
  if (sprite.a < 0.012) discard;

  vec3 rgb = sprite.rgb * vTint;
  float alpha = sprite.a * vTintAlpha;
  // Foliage colour = tint x (0.35 + 1.1 x luminance) (§3.1 row 5).
  // 叶片颜色 = 色相 x (0.35 + 1.1 x 亮度)。
  if (vLeaf > 0.5) {
    float luma = dot(sprite.rgb, vec3(0.299, 0.587, 0.114));
    rgb = sprite.rgb * vTint * (0.35 + 1.1 * luma);
  }
  // Warm lilac sheen rising with height, instead of the original turquoise.
  // 叠加暖李紫光泽，替代原版的青色调。
  rgb *= mix(vec3(1.0), vec3(0.92, 0.78, 0.98) * 1.5, 0.18);
  // Flowers near the cursor brighten.
  // 光标附近的花增亮。
  rgb *= 1.0 + uBrightnessOnTouch * vGlow.x * 10.0;
  rgb *= vFog;

  // Dispersed points collapse into glowing bokeh orbs; leaves fade away.
  // 爆散时点收缩为发光散斑，叶片淡出。
  if (vDisperse > 0.001) {
    float d = length(local) * 2.0;
    float orb = pow(max(0.0, 1.0 - d), 2.4);
    vec3 orbColor = mix(rgb, vec3(1.0, 0.78, 0.55), 0.42) * orb * 2.0;
    rgb = mix(rgb, orbColor, vDisperse);
    alpha = mix(alpha, orb * (1.0 - vLeaf * 0.9), vDisperse);
  }
  gl_FragColor = vec4(rgb * alpha, alpha);
}
`;

const POINT_VERT = `precision mediump float;
#define DEPTH ${DEPTH.toFixed(1)}
#define BACK ${BACK.toFixed(1)}
attribute vec3 aPos;
attribute vec2 aMisc;
uniform mat4 uProj;
uniform mat4 uView;
uniform vec3 uCamPos;
uniform float uTime;
uniform float uDustSize;
uniform float uViewportScale;
varying vec2 vSeed;
varying float vFade;
void main() {
  vec3 p = aPos;
  // Dust shares the canopy's wrap band so the motes stay endless too.
  // 尘埃与花廊共用回绕带，同样无限延伸。
  p.z = uCamPos.z - (mod(uCamPos.z - p.z + BACK, DEPTH) - BACK);
  p.y += sin(uTime * 0.11 + aMisc.y * 6.2831) * 1.4;
  p.x += cos(uTime * 0.08 + aMisc.x * 6.2831) * 1.8;
  vec4 mv = uView * vec4(p, 1.0);
  gl_Position = uProj * mv;
  float dist = max(-mv.z, 0.001);
  gl_PointSize = clamp(uDustSize * uViewportScale / dist, 1.0, 140.0);
  vSeed = aMisc;
  vFade = (1.0 - smoothstep(14.0, 66.0, dist)) * (0.35 + 0.65 * aMisc.x);
}
`;

const DUST_FRAG = `
precision mediump float;
uniform sampler2D uDust;
uniform float uMaxAlpha;
uniform float uFadeSpeed;
uniform float uTime;
varying vec2 vSeed;
varying float vFade;
void main() {
  vec4 tex = texture2D(uDust, vec2(0.5, 0.5));
  float pulse = 0.55 + 0.45 * sin(uTime * uFadeSpeed + vSeed.y * 6.2831);
  gl_FragColor = vec4(tex.rgb, tex.a * vFade * pulse * uMaxAlpha);
}
`;

const RAY_VERT = `
precision mediump float;
attribute vec2 aPosition;
uniform float uOffset;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  vUv.x += uOffset;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const RAY_FRAG = `
precision mediump float;
uniform sampler2D uTexture;
uniform float uAlpha;
varying vec2 vUv;
void main() {
  vec4 tex = texture2D(uTexture, vec2(vUv.x, vUv.y));
  gl_FragColor = vec4(tex.rgb, tex.a * uAlpha);
}
`;

const FULL_VERT = `
precision mediump float;
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const BLUR_FRAG = `
precision mediump float;
uniform sampler2D uTexture;
uniform vec2 uDirection;
uniform float uThreshold;
varying vec2 vUv;
void main() {
  vec4 sum = vec4(0.0);
  for (int i = -2; i <= 2; i += 1) {
    vec4 tex = texture2D(uTexture, vUv + uDirection * float(i));
    sum += tex * clamp(dot(tex.rgb, vec3(0.299, 0.587, 0.114)) - uThreshold, 0.0, 1.0);
  }
  gl_FragColor = sum / 5.0;
}
`;

const COMPOSITE_FRAG = `
precision mediump float;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uBloomStrength;
uniform float uSplit;
uniform float uVignetteShrink;
uniform float uGrain;
uniform float uTime;
varying vec2 vUv;
void main() {
  vec2 centred = vUv - 0.5;
  float radius = length(centred) * 1.42;
  // Chromatic split pass: red and blue drift outward with scroll and width (§3.1).
  // 色差分离：红蓝通道按强度与滚动速度向外/向内偏移。
  // The reference confines the split to the outer halo, so the canopy stays sharp.
  // 参考稿的色差只作用于画面外圈，花冠本体保持清晰。
  float ab = smoothstep(0.42, 1.1, radius);
  vec2 offset = normalize(centred + vec2(1e-5)) * ab * uSplit * 0.0075;
  vec3 scene;
  scene.r = texture2D(uScene, vUv + offset).r;
  scene.g = texture2D(uScene, vUv).g;
  scene.b = texture2D(uScene, vUv - offset).b;
  // The scene is the full-resolution buffer; the quarter-res bright pass is added on top.
  // 场景为全分辨率缓冲，叠加其上的才是 1/4 分辨率亮部。
  scene += texture2D(uBloom, vUv).rgb * uBloomStrength;
  // Vignette that shrinks with scroll speed (§3.1).
  // 暗角随滚动速度收缩。
  float inner = 0.32 - uVignetteShrink * 0.16;
  float outer = 1.02 - uVignetteShrink * 0.28;
  scene *= 1.0 - smoothstep(inner, outer, radius) * 0.8;
  float grain = fract(sin(dot(vUv * 91.7 + uTime, vec2(12.9898, 78.233))) * 43758.5453);
  scene += (grain - 0.5) * uGrain;
  gl_FragColor = vec4(clamp(scene, 0.0, 1.0), 1.0);
}
`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader) || "unknown";
    gl.deleteShader(shader);
    throw new Error(`Shader compile failed: ${log}`);
  }
  return shader;
}

function makeProgram(gl, vert, frag) {
  const handle = gl.createProgram();
  const v = compile(gl, gl.VERTEX_SHADER, vert);
  const f = compile(gl, gl.FRAGMENT_SHADER, frag);
  gl.attachShader(handle, v);
  gl.attachShader(handle, f);
  gl.linkProgram(handle);
  gl.deleteShader(v);
  gl.deleteShader(f);
  if (!gl.getProgramParameter(handle, gl.LINK_STATUS)) {
    throw new Error(`Program link failed: ${gl.getProgramInfoLog(handle)}`);
  }
  const uniforms = {};
  const count = gl.getProgramParameter(handle, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i += 1) {
    const name = gl.getActiveUniform(handle, i).name.replace(/\[0\]$/, "");
    uniforms[name] = gl.getUniformLocation(handle, name);
  }
  const attributes = {};
  const attributeCount = gl.getProgramParameter(handle, gl.ACTIVE_ATTRIBUTES);
  for (let i = 0; i < attributeCount; i += 1) {
    const name = gl.getActiveAttrib(handle, i).name;
    attributes[name] = gl.getAttribLocation(handle, name);
  }
  return { handle, uniforms, attributes };
}

function imageTexture(gl, source) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  return tex;
}

function radialCanvas(size, stops) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  for (const [at, colour] of stops) gradient.addColorStop(at, colour);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

function createTarget(gl, width, height, depth) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    width,
    height,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    null,
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const framebuffer = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(
    gl.FRAMEBUFFER,
    gl.COLOR_ATTACHMENT0,
    gl.TEXTURE_2D,
    tex,
    0,
  );
  let renderbuffer = null;
  if (depth) {
    renderbuffer = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, renderbuffer);
    gl.renderbufferStorage(
      gl.RENDERBUFFER,
      gl.DEPTH_COMPONENT16,
      width,
      height,
    );
    gl.framebufferRenderbuffer(
      gl.FRAMEBUFFER,
      gl.DEPTH_ATTACHMENT,
      gl.RENDERBUFFER,
      renderbuffer,
    );
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { tex, framebuffer, renderbuffer, width, height };
}

function disposeTarget(gl, target) {
  if (!target) return;
  gl.deleteTexture(target.tex);
  gl.deleteFramebuffer(target.framebuffer);
  if (target.renderbuffer) gl.deleteRenderbuffer(target.renderbuffer);
}

function perspective(out, fovDegrees, aspect, near, far) {
  const f = 1 / Math.tan((fovDegrees * Math.PI) / 360);
  out.fill(0);
  out[0] = f / aspect;
  out[5] = f;
  out[10] = (far + near) / (near - far);
  out[11] = -1;
  out[14] = (2 * far * near) / (near - far);
  return out;
}

function lookAt(out, eye, target, up) {
  let zx = eye[0] - target[0];
  let zy = eye[1] - target[1];
  let zz = eye[2] - target[2];
  let length = Math.hypot(zx, zy, zz) || 1;
  zx /= length;
  zy /= length;
  zz /= length;
  let xx = up[1] * zz - up[2] * zy;
  let xy = up[2] * zx - up[0] * zz;
  let xz = up[0] * zy - up[1] * zx;
  length = Math.hypot(xx, xy, xz) || 1;
  xx /= length;
  xy /= length;
  xz /= length;
  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;
  out[0] = xx;
  out[1] = yx;
  out[2] = zx;
  out[3] = 0;
  out[4] = xy;
  out[5] = yy;
  out[6] = zy;
  out[7] = 0;
  out[8] = xz;
  out[9] = yz;
  out[10] = zz;
  out[11] = 0;
  out[12] = -(xx * eye[0] + xy * eye[1] + xz * eye[2]);
  out[13] = -(yx * eye[0] + yy * eye[1] + yz * eye[2]);
  out[14] = -(zx * eye[0] + zy * eye[1] + zz * eye[2]);
  out[15] = 1;
  return out;
}

/* Sprite rows per pool (§3.1): pool 0 rows 0-1, pool 1 row 2, pool 2 rows 3-4,
   leaves row 5, floor row 6.
   分区行范围：花池 0 为 0-1 行，池 1 为第 2 行，池 2 为 3-4 行，叶为第 5 行，地面层为第 6 行。 */
const POOL_ROWS = [
  [0, 1],
  [2, 2],
  [3, 4],
];
const LEAF_ROW = 5;
const FLOOR_ROW = 6;

/* Palette slots: 0-2 flower pool tints, 3-5 foliage, 6 sparkle, 7 ceiling band.
   配色槽位：0-2 花池色调，3-5 叶色，6 微光，7 顶层花廊。 */
const TINTS = [
  [PALETTE.magenta, 1],
  [PALETTE.goldHot, 1],
  [PALETTE.pinkLight, 0.98],
  [PALETTE.wine, 0.8],
  [PALETTE.bronze, 0.75],
  [PALETTE.plum, 0.8],
  [PALETTE.sparkle, 0.95],
  [PALETTE.lilacLight, 0.95],
];
const LEAF_TINTS = [PALETTE.wine, PALETTE.bronze, PALETTE.plum];

/* Generate the cloud from the terrain map: its RGB decides whether a point is a
   flower pool, a leaf or a ceiling sprite (§3.1).
   依据地形分区图采样生成点云：颜色决定花池、叶片或顶层点。 */
function buildCloud(mapCanvas, target) {
  const ctx = mapCanvas.getContext("2d", { willReadFrequently: true });
  const { width, height } = mapCanvas;
  const data = ctx.getImageData(0, 0, width, height).data;
  const random = rng(20261222);
  const pos = new Float32Array(target * 3);
  const cell = new Float32Array(target * 3);
  const misc = new Float32Array(target * 3);
  const disp = new Float32Array(target * 3);
  let count = 0;
  let guard = 0;
  while (count < target && guard < target * 40) {
    guard += 1;
    const tx = Math.min(width - 1, Math.floor(random() * width));
    const ty = Math.min(height - 1, Math.floor(random() * height));
    const i = (ty * width + tx) * 4;
    let pool = -1;
    for (let p = 0; p < POOL_COLORS.length; p += 1) {
      const [r, g, b] = POOL_COLORS[p];
      if (
        Math.abs(data[i] - r) < 28 &&
        Math.abs(data[i + 1] - g) < 28 &&
        Math.abs(data[i + 2] - b) < 28
      )
        pool = p;
    }
    const u = (tx / width) * 2 - 1;
    const forward = (ty / height) * DEPTH;
    const lane = pathX(forward);
    const lateral = lane + u * HALF_WIDTH;
    const depth = -(ENTRY_Z + forward);
    let tint;
    let rowLow;
    let rowHigh;
    let isFlower;
    if (pool >= 0) {
      tint = pool;
      [rowLow, rowHigh] = POOL_ROWS[pool];
      isFlower = 1;
    } else if (random() < 0.4) {
      tint = 3 + Math.floor(random() * 3);
      rowLow = LEAF_ROW;
      rowHigh = LEAF_ROW;
      isFlower = 0;
    } else {
      tint = 7;
      rowLow = FLOOR_ROW;
      rowHigh = FLOOR_ROW;
      isFlower = 1;
    }
    const seed = random();
    const floor = floorY(u, forward) * HEIGHT;
    let y;
    if (pool >= 0) {
      // Racemes hang from the arch toward the lane.
      // 花序自拱面垂落，向通道方向延伸。
      y = floor + random() * 2.4;
    } else if (tint < 6) {
      y = floor + 0.4 + random() * 1.5;
    } else {
      y = floor - random() * CEILING_HANG;
    }
    // Carve the open centre so nothing crowds the headline (§3.1 negative space).
    // 中央留白：紧贴标题区的花簇按密度跳过，保证拱形中央暗而空。
    const laneGap = Math.abs(lateral - lane);
    const heightGap = Math.abs(y + 0.8);
    if (laneGap < 2.6 && heightGap < 3.4) {
      const crowding = (1 - laneGap / 2.6) * (1 - heightGap / 3.4);
      if (random() < crowding * 0.3) continue;
    }
    const p3 = count * 3;
    pos[p3] = lateral + (random() - 0.5) * 0.5;
    pos[p3 + 1] = y + (random() - 0.5) * 0.3;
    pos[p3 + 2] = depth + (random() - 0.5) * 0.6;
    // Column = ceil(noise x 8) for flowers and ceil(seed x 8) for leaves (§3.1).
    // 花朵列由噪声取值，叶片列由种子取值。
    const column = Math.min(7, Math.floor((pool >= 0 ? random() : seed) * 8));
    const row =
      rowLow === rowHigh
        ? rowLow
        : rowLow + Math.floor(random() * (rowHigh - rowLow + 1));
    cell[p3] = row;
    cell[p3 + 1] = column;
    // Only leaves and floor sprites take a random angle; flowers hang straight.
    // 仅叶片与顶层点带随机角度，花朵保持垂直。
    cell[p3 + 2] = isFlower ? 0 : (seed * 2 - 1) * Math.PI * 2;
    misc[p3] = seed;
    misc[p3 + 1] = tint;
    misc[p3 + 2] = isFlower;
    // Dispersal offsets, shaped by randomnessWeight .53 (§3.2).
    const jitter = () => (random() * 2 - 1) ** 3;
    disp[p3] = jitter() * HALF_WIDTH * 1.2;
    disp[p3 + 1] = jitter() * HEIGHT * 1.6;
    disp[p3 + 2] = jitter() * 6;
    count += 1;
  }
  return {
    count,
    pos: pos.subarray(0, count * 3),
    cell: cell.subarray(0, count * 3),
    misc: misc.subarray(0, count * 3),
    disp: disp.subarray(0, count * 3),
  };
}

function buildDust(count) {
  const random = rng(90210);
  const pos = new Float32Array(count * 3);
  const misc = new Float32Array(count * 2);
  for (let i = 0; i < count; i += 1) {
    pos[i * 3] = (random() * 2 - 1) * HALF_WIDTH * 1.15;
    pos[i * 3 + 1] = -2 + random() * 12;
    pos[i * 3 + 2] = -(ENTRY_Z + random() * DEPTH);
    misc[i * 2] = random();
    misc[i * 2 + 1] = random();
  }
  return { count, pos, misc };
}

const packVector4 = (values) => {
  const out = new Float32Array(values.length * 4);
  values.forEach(([value, alpha], index) => {
    const n = parseInt(value.slice(1), 16);
    out[index * 4] = ((n >> 16) & 255) / 255;
    out[index * 4 + 1] = ((n >> 8) & 255) / 255;
    out[index * 4 + 2] = (n & 255) / 255;
    out[index * 4 + 3] = alpha;
  });
  return out;
};

const packVector3 = (values) => {
  const out = new Float32Array(values.length * 3);
  values.forEach((value, index) => {
    const n = parseInt(value.slice(1), 16);
    out[index * 3] = ((n >> 16) & 255) / 255;
    out[index * 3 + 1] = ((n >> 8) & 255) / 255;
    out[index * 3 + 2] = (n & 255) / 255;
  });
  return out;
};

export function createEngine({
  container,
  sheetA,
  sheetB,
  terrain,
  rayCanvases,
  reducedMotion = false,
  scrollMode = "wheel",
  onReady,
  onIntroShown,
}) {
  // Page mode lives inside a scrolling multi-page document: the fly-through follows the
  // document scroll instead of hijacking wheel/arrow keys.
  // 页面模式置于可滚动的多页文档中：镜头前移跟随文档滚动，不劫持滚轮与方向键。
  const pageMode = scrollMode === "page";
  const canvasElement = document.createElement("canvas");
  container.appendChild(canvasElement);
  const contextAttributes = {
    alpha: false,
    antialias: false,
    depth: true,
    premultipliedAlpha: false,
    powerPreference: "high-performance",
  };
  // WebGL2 first: the sprite atlases are 1500x1312, and a non-power-of-two texture wrapped
  // with REPEAT is incomplete under WebGL1, which silently samples as black. The shaders are
  // still GLSL ES 1.00, so WebGL2 accepts them unchanged.
  // 优先取 WebGL2：图集为 1500×1312 的非 2 次幂尺寸，在 WebGL1 下以 REPEAT 包裹会判定为
  // 不完整纹理并静默采样为黑色。着色器仍是 GLSL ES 1.00，WebGL2 可直接编译。
  const gl =
    canvasElement.getContext("webgl2", contextAttributes) ||
    canvasElement.getContext("webgl", contextAttributes);
  if (!gl) return { ok: false, reason: "webgl-unavailable" };

  let listeners = [];
  let engine = null;

  try {
    const cloudProgram = makeProgram(gl, VERT, FRAG);
    const dustProgram = makeProgram(gl, POINT_VERT, DUST_FRAG);
    const rayProgram = makeProgram(gl, RAY_VERT, RAY_FRAG);
    const blurProgram = makeProgram(gl, FULL_VERT, BLUR_FRAG);
    const compositeProgram = makeProgram(gl, FULL_VERT, COMPOSITE_FRAG);

    const sheetATex = imageTexture(gl, sheetA);
    const sheetBTex = imageTexture(gl, sheetB);
    const dustTex = imageTexture(
      gl,
      radialCanvas(96, [
        [0, "rgba(255,196,140,0.95)"],
        [0.34, "rgba(255,194,222,0.3)"],
        [1, "rgba(0,0,0,0)"],
      ]),
    );
    const rayTexes = rayCanvases.map((source) => imageTexture(gl, source));

    // Target scales with DEPTH but stays near the original vertex budget so the
    // longer corridor does not cost framerate; sprite size carries the fullness.
    // 目标点数随 DEPTH 上调但尽量贴近原有顶点预算，让更长的走廊不牺牲帧率，
    // 饱满度主要由 sprite 尺寸承担。
    const cloud = buildCloud(terrain, reducedMotion ? 13000 : 84000);
    const dust = buildDust(reducedMotion ? 360 : 1100);

    const buffers = {};
    const bindData = (name, data) => {
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      buffers[name] = buffer;
    };
    bindData("pos", cloud.pos);
    bindData("cell", cloud.cell);
    bindData("misc", cloud.misc);
    bindData("disp", cloud.disp);
    bindData("dustPos", dust.pos);
    bindData("dustMisc", dust.misc);
    bindData("quad", new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));

    const paletteUniform = packVector4(TINTS);

    const proj = new Float32Array(16);
    const viewMatrix = new Float32Array(16);
    let sceneTarget = null;
    let blurA = null;
    let blurB = null;
    let width = 2;
    let height = 2;
    let split = 0.3;

    const state = {
      time: 0,
      last: 0,
      running: false,
      intro: 0,
      introShown: false,
      scrollRaw: 0,
      scrollRange: 1,
      easedPhase: 0,
      velocity: 0,
      driftEase: pageMode ? 0 : 1,
      autoScroll: pageMode ? 0 : 1,
      mouse: { x: 0.5, y: 0.5, animX: 0.5, animY: 0.5, active: 0, wanted: 0 },
      world: [0, 0, 0],
      disperse: 0,
      disperseTarget: 0,
      gust: 0,
      camera: [0, 0, 0],
    };

    function resize() {
      const dpr = Math.min(
        window.devicePixelRatio || 1,
        reducedMotion ? 1.5 : 1.75,
      );
      width = Math.max(2, Math.round(window.innerWidth * dpr));
      height = Math.max(2, Math.round(window.innerHeight * dpr));
      canvasElement.width = width;
      canvasElement.height = height;
      disposeTarget(gl, sceneTarget);
      disposeTarget(gl, blurA);
      disposeTarget(gl, blurB);
      sceneTarget = createTarget(gl, width, height, true);
      const bw = Math.max(2, Math.round(width / 4));
      const bh = Math.max(2, Math.round(height / 4));
      blurA = createTarget(gl, bw, bh, false);
      blurB = createTarget(gl, bw, bh, false);
      if (pageMode) {
        // Progress maps straight onto the document scroll, so one unit interval is enough.
        // 进度直接映射文档滚动，一个单位区间即可。
        state.scrollRange = 1000;
      } else {
        // One phase unit spans one wrapped corridor, so the range follows directly from
        // the desired travel per wheel pixel. This keeps responsiveness independent of
        // viewport size; the old 15 x viewport formula needed roughly 200 wheel notches
        // to cover a single corridor cycle.
        // 一个相位单位等于一段完整循环走廊，故行程区间直接由“每单位滚轮像素走多远”推出，
        // 灵敏度不再随视口变大而变暗（旧公式走完一段需约 200 次滚轮刻度）。
        state.scrollRange = (DEPTH - 16) / WHEEL_TRAVEL;
      }
      // Split pass intensity from the brief: stronger below 1440 CSS px (§3.1).
      split = 0.18 + 0.16 * clamp((window.innerWidth - 768) / 672, 0, 1);
    }

    const on = (target, type, handler, options) => {
      target.addEventListener(type, handler, options);
      listeners.push([target, type, handler, options]);
    };

    function attribute(program, name, buffer, size) {
      const location = program.attributes[name];
      if (location === undefined || location < 0) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
    }

    function disableAttributes(program) {
      Object.values(program.attributes).forEach((location) => {
        if (location >= 0) gl.disableVertexAttribArray(location);
      });
    }

    function fullscreen(program) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers.quad);
      const location = program.attributes.aPosition;
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    function advanceScroll(delta) {
      // Unbounded accumulation: cycles are fractional, the integer part is the
      // tile index of the endless corridor — there is no end to reach.
      // 滚动量不再取模：小数部分是当前循环内的进度，整数部分是无限花廊的格子序号。
      state.scrollRaw += delta;
    }

    // Wheel deltas arrive in different units depending on the browser: 0 = pixels,
    // 1 = lines, 2 = pages. Normalising to pixels keeps one gesture the same speed
    // everywhere (Firefox and Linux report lines, roughly 33x smaller).
    // 滚轮增量单位因浏览器而异（0=像素、1=行、2=页），统一换算为像素，
    // 保证同一手势在各浏览器一致（Firefox / Linux 以“行”上报，约差 33 倍）。
    const WHEEL_LINE = 33;
    function wheelPixels(event) {
      if (event.deltaMode === 1) return event.deltaY * WHEEL_LINE;
      if (event.deltaMode === 2) return event.deltaY * window.innerHeight;
      return event.deltaY;
    }

    function update(dt) {
      // Idle forward drift, eased toward the auto-scroll flag (§3.2).
      // Expressed in phase units so retuning wheel sensitivity never changes the crawl.
      // 缓行以相位表达，因此调整滚轮灵敏度不会连带改变巡航速度。
      state.driftEase = lerp(
        state.driftEase,
        state.autoScroll,
        clamp(dt * 2.5, 0, 1),
      );
      if (!reducedMotion && state.driftEase > 0.001) {
        state.scrollRaw +=
          state.driftEase *
          ((IDLE_CRAWL / (DEPTH - 16)) * state.scrollRange) *
          dt;
      }
      const target = state.scrollRaw / state.scrollRange;
      const previous = state.easedPhase;
      // Frame-rate independent follow, one step of CAMERA_SMOOTH at 60fps: flicks still
      // glide but no longer trail far behind the input, which read as stutter. Phase is
      // continuous across tile boundaries, so the camera never rewinds.
      // 与帧率无关的追随（以 60fps 单帧比例为基准）：惯性滑行保留，但不再明显滞后于输入
      // （即卡顿感来源）；相位跨格子连续，相机只会前行、永不退回。
      state.easedPhase +=
        (target - state.easedPhase) *
        (1 - Math.pow(1 - CAMERA_SMOOTH, clamp(dt * 60, 0.2, 4)));
      // Motion read in wheel pixels per frame, keeping the split / vignette response
      // calibrated however sensitivity is tuned.
      // 速度量以“每帧滚轮像素”计量，使色散与暗角反馈不随灵敏度调节而失真。
      let diff = state.easedPhase - previous;
      state.velocity = lerp(
        state.velocity,
        (Math.abs(diff) * state.scrollRange) / 220,
        clamp(dt * 8, 0, 1),
      );
      if (state.velocity > 10) state.velocity = 10;

      // Hover dispersal: out at 2.5/s, back at 3/s (§3.2).
      state.disperse = lerp(
        state.disperse,
        state.disperseTarget,
        clamp(dt * (state.disperseTarget > state.disperse ? 2.5 : 3), 0, 1),
      );
      state.gust = lerp(
        state.gust,
        state.disperseTarget,
        clamp(dt * 2.5, 0, 1),
      );

      state.mouse.animX = lerp(
        state.mouse.animX,
        state.mouse.x,
        clamp(dt * 6, 0, 1),
      );
      state.mouse.animY = lerp(
        state.mouse.animY,
        state.mouse.y,
        clamp(dt * 6, 0, 1),
      );
      state.mouse.active = lerp(
        state.mouse.active,
        state.mouse.wanted,
        clamp(dt * 4, 0, 1),
      );

      if (state.intro < 1) {
        state.intro = clamp(state.intro + dt * 0.45, 0, 1);
        if (state.intro > 0.35 && !state.introShown) {
          state.introShown = true;
          onIntroShown?.();
        }
      }
    }

    function render() {
      // Breath container: a slow rotation on X, eased from the intro angle (§3.1).
      const breath = reducedMotion
        ? 0
        : Math.sin(state.time * 0.19) * 0.5 +
          Math.sin(state.time * 0.071) * 0.3;
      const introLift = lerp(
        -2.6,
        0,
        smoothstep(clamp(state.intro / 0.7, 0, 1)),
      );
      // Phase wraps inside one DEPTH tile for the periodic path functions while
      // the integer tile index carries the camera ever forward; every shader
      // distance is camera-relative and small, so precision never degrades.
      // 相位在一个 DEPTH 格子内循环以匹配周期化路径，整数格子序号推动相机持续前行；
      // 着色器中的坐标差始终以相机为锚且数值很小，精度不会退化。
      const forward = 8 + (((state.easedPhase % 1) + 1) % 1) * (DEPTH - 16);
      const tile = Math.floor(state.easedPhase);
      const z = -(ENTRY_Z + forward) - tile * DEPTH;
      const laneX = pathX(forward);
      const laneY = pathY(forward) * HEIGHT * 0.9 + 0.9 + breath * 0.1;
      const eye = [laneX, laneY, z];
      const target = [
        laneX * 0.6,
        laneY - 0.5 - introLift * 0.08 - breath * 0.04,
        z - 14,
      ];
      state.camera = eye;

      const aspect = width / height;
      // fovMultiplier 1.2, widening by 1 + p x 1.2 while dispersing (§3.1, §3.2).
      const fov = 27 * 1.2 * (1 + state.disperse * 1.2);
      perspective(proj, fov, aspect, 1, 120);
      lookAt(viewMatrix, eye, target, [0, 1, 0]);

      // Pointer into world space at the focal plane. y is inverted because the stage is
      // mirrored, so the glow stays under the real cursor (§3.2).
      const planeDistance = 16;
      const tanHalf = Math.tan((fov * Math.PI) / 360);
      const halfHeight = tanHalf * planeDistance;
      const halfWidth = halfHeight * aspect;
      state.world = [
        laneX + (state.mouse.animX - 0.5) * 2 * halfWidth,
        laneY + (0.5 - state.mouse.animY) * 2 * halfHeight,
        z + planeDistance,
      ];

      gl.bindFramebuffer(gl.FRAMEBUFFER, sceneTarget.framebuffer);
      gl.viewport(0, 0, width, height);
      gl.clearColor(0.012, 0.012, 0.018, 1);
      gl.enable(gl.DEPTH_TEST);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);

      let u = cloudProgram.uniforms;
      gl.useProgram(cloudProgram.handle);
      gl.uniformMatrix4fv(u.uProj, false, proj);
      gl.uniformMatrix4fv(u.uView, false, viewMatrix);
      gl.uniform3fv(u.uCamPos, eye);
      gl.uniform3fv(u.uMouseWorld, state.world);
      gl.uniform1f(u.uMouseActive, state.mouse.active);
      gl.uniform1f(u.uTime, state.time);
      gl.uniform1f(u.uFlowerBaseScale, 3853);
      gl.uniform1f(u.uLeavesBaseScale, 2500);
      gl.uniform1f(u.uFlowerBloomDistance, 24);
      gl.uniform1f(u.uLeafGrowDistance, 55);
      gl.uniform1f(u.uNegativeSpaceDeepness, 0.184);
      gl.uniform1f(u.uViewportScale, SCALE_TO_PIXELS * (height / 900));
      gl.uniform1f(u.uGrow, smoothstep(state.intro));
      gl.uniform1f(u.uDisperse, smoothstep(state.disperse));
      gl.uniform1f(u.uDisperseSize, 0.4);
      gl.uniform1f(u.uDispersionAmount, 1.334);
      gl.uniform1f(u.uSpriteSheetMix, 0.5);
      gl.uniform1f(u.uSigmoidSteepness, 15);
      gl.uniform1f(u.uBrightnessOnTouch, 0.5);
      // Cancels the CSS stage mirror so authored sprites keep their hang.
      // 补偿画布的镜像翻转，使绘制朝向即为最终垂落朝向。
      gl.uniform1f(u.uFlip, -1);
      gl.uniform4fv(u.uPalette, paletteUniform);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, sheetATex);
      gl.uniform1i(u.uSheetA, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, sheetBTex);
      gl.uniform1i(u.uSheetB, 1);
      attribute(cloudProgram, "aPos", buffers.pos, 3);
      attribute(cloudProgram, "aCell", buffers.cell, 3);
      attribute(cloudProgram, "aMisc", buffers.misc, 3);
      attribute(cloudProgram, "aDisp", buffers.disp, 3);
      gl.drawArrays(gl.POINTS, 0, cloud.count);
      disableAttributes(cloudProgram);

      // Floating dust, additive, faint (§3.1: uDustSize 72, max alpha .05, fade 1.3).
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      u = dustProgram.uniforms;
      gl.useProgram(dustProgram.handle);
      gl.uniformMatrix4fv(u.uProj, false, proj);
      gl.uniformMatrix4fv(u.uView, false, viewMatrix);
      // Dust wraps around the live camera position, same band as the canopy.
      // 尘埃以相机为锚回绕，与花廊共用同一循环带。
      gl.uniform3fv(u.uCamPos, eye);
      gl.uniform1f(u.uTime, state.time);
      gl.uniform1f(u.uDustSize, 72);
      gl.uniform1f(u.uViewportScale, height / 900);
      gl.uniform1f(u.uMaxAlpha, 0.05);
      gl.uniform1f(u.uFadeSpeed, 1.3);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, dustTex);
      gl.uniform1i(u.uDust, 2);
      attribute(dustProgram, "aPos", buffers.dustPos, 3);
      attribute(dustProgram, "aMisc", buffers.dustMisc, 2);
      gl.drawArrays(gl.POINTS, 0, dust.count);
      disableAttributes(dustProgram);

      // Soft god rays over the canopy (§3.1: three textures).
      gl.disable(gl.DEPTH_TEST);
      u = rayProgram.uniforms;
      gl.useProgram(rayProgram.handle);
      gl.activeTexture(gl.TEXTURE5);
      gl.uniform1i(u.uTexture, 5);
      for (let i = 0; i < rayTexes.length; i += 1) {
        gl.bindTexture(gl.TEXTURE_2D, rayTexes[i]);
        gl.uniform1f(u.uAlpha, (0.16 - i * 0.04) * (1 - state.disperse * 0.5));
        gl.uniform1f(
          u.uOffset,
          Math.sin(state.time * 0.05 + i) * 0.06 +
            (((state.easedPhase % 1) + 1) % 1) * 0.2,
        );
        fullscreen(rayProgram);
      }
      disableAttributes(rayProgram);

      // Bloom: bright pass and separable blur at quarter resolution (§3.1).
      gl.disable(gl.BLEND);
      gl.bindFramebuffer(gl.FRAMEBUFFER, blurA.framebuffer);
      gl.viewport(0, 0, blurA.width, blurA.height);
      u = blurProgram.uniforms;
      gl.useProgram(blurProgram.handle);
      gl.activeTexture(gl.TEXTURE6);
      gl.bindTexture(gl.TEXTURE_2D, sceneTarget.tex);
      gl.uniform1i(u.uTexture, 6);
      gl.uniform1f(u.uThreshold, 0.26);
      gl.uniform2f(u.uDirection, 1.4 / blurA.width, 0);
      fullscreen(blurProgram);

      gl.bindFramebuffer(gl.FRAMEBUFFER, blurB.framebuffer);
      gl.bindTexture(gl.TEXTURE_2D, blurA.tex);
      gl.uniform2f(u.uDirection, 0, 1.4 / blurA.height);
      fullscreen(blurProgram);

      // Composite: bloom add, split pass, vignette shrinking with speed, grain (§3.1).
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, width, height);
      u = compositeProgram.uniforms;
      gl.useProgram(compositeProgram.handle);
      gl.activeTexture(gl.TEXTURE6);
      gl.bindTexture(gl.TEXTURE_2D, sceneTarget.tex);
      gl.uniform1i(u.uScene, 6);
      gl.activeTexture(gl.TEXTURE7);
      gl.bindTexture(gl.TEXTURE_2D, blurB.tex);
      gl.uniform1i(u.uBloom, 7);
      gl.uniform1f(u.uBloomStrength, 0.85);
      gl.uniform1f(u.uSplit, split * (1 + clamp(state.velocity, 0, 1) * 0.6));
      gl.uniform1f(u.uVignetteShrink, clamp(state.velocity, 0, 1) * 0.5);
      gl.uniform1f(u.uGrain, 0.012);
      gl.uniform1f(u.uTime, state.time);
      fullscreen(compositeProgram);
      disableAttributes(compositeProgram);
      gl.depthMask(true);
    }

    function frame(now) {
      if (!state.running) return;
      const dt = clamp((now - (state.last || now)) / 1000, 0, 0.05);
      state.last = now;
      state.time += dt;
      update(dt);
      render();
      requestAnimationFrame(frame);
    }

    const onPointerMove = (event) => {
      // Normalised as x = pageX / innerWidth, y = 1 - (pageY - scrollY) / innerHeight (§3.2).
      state.mouse.x = event.clientX / window.innerWidth;
      state.mouse.y = 1 - (event.clientY - window.scrollY) / window.innerHeight;
      if (event.pointerType !== "touch") state.mouse.wanted = 1;
    };
    const onPointerOut = () => {
      state.mouse.wanted = 0;
    };
    const onWheel = (event) => {
      // In page mode the document must keep scrolling; the camera reads scrollY instead.
      // 页面模式下文档必须继续滚动，镜头改由 scrollY 驱动。
      if (pageMode) return;
      event.preventDefault();
      // Every wheel delta accumulates; scrolling down moves the camera forward (§3.2).
      // 滚轮增量先按单位归一化再累加，向下滚动即向前穿越。
      advanceScroll(wheelPixels(event));
    };
    let touchY = null;
    const onTouchStart = (event) => {
      if (event.touches.length === 1) touchY = event.touches[0].clientY;
    };
    const onTouchMove = (event) => {
      if (event.touches.length !== 1 || touchY === null) return;
      event.preventDefault();
      const y = event.touches[0].clientY;
      // touchMultiplier 20 (§3.2): dragging up advances the fly-through. Lowered to
      // match the new wheel gain so touch does not become oversensitive.
      // 触控拖拽倍率调低以与新滚轮灵敏度对齐，避免手机端反向变得过敏。
      advanceScroll((touchY - y) * 6);
      touchY = y;
      state.mouse.x = event.touches[0].clientX / window.innerWidth;
      state.mouse.y = 1 - event.touches[0].clientY / window.innerHeight;
    };
    const onTouchEnd = () => {
      touchY = null;
    };
    const onKeyDown = (event) => {
      if (pageMode) return;
      // keyStep 120 (§3.2)
      if (event.key === "ArrowDown" || event.key === "PageDown")
        advanceScroll(300);
      else if (event.key === "ArrowUp" || event.key === "PageUp")
        advanceScroll(-300);
      else return;
      event.preventDefault();
    };

    // Page mode: the fly-through is scrubbed by the document scroll, and the render loop
    // stops while the canopy is off-screen or the tab is hidden.
    // 页面模式：滚动条驱动穿越；花廊离屏或标签页隐藏时暂停渲染循环。
    let disposed = false;
    let paused = false;
    const syncPageScroll = () => {
      if (!pageMode) return;
      const span = Math.max(480, window.innerHeight * 1.5);
      const progress = clamp(window.scrollY / span, 0, 0.96);
      state.scrollRaw = progress * state.scrollRange;
    };
    const onScrollState = () => {
      const rect = canvasElement.getBoundingClientRect();
      const shouldPause =
        document.hidden || rect.bottom <= 0 || rect.top >= window.innerHeight;
      if (shouldPause === paused || disposed) return;
      paused = shouldPause;
      if (paused) {
        state.running = false;
      } else {
        state.running = true;
        requestAnimationFrame((stamp) => {
          state.last = stamp;
          frame(stamp);
        });
      }
    };

    resize();
    syncPageScroll();
    on(window, "resize", resize);
    on(
      window,
      "scroll",
      () => {
        syncPageScroll();
        onScrollState();
      },
      { passive: true },
    );
    on(document, "visibilitychange", onScrollState);
    on(window, "pointermove", onPointerMove, { passive: true });
    on(window, "pointerout", onPointerOut, { passive: true });
    on(window, "wheel", onWheel, { passive: false });
    on(window, "touchstart", onTouchStart, { passive: true });
    on(window, "touchmove", onTouchMove, { passive: false });
    on(window, "touchend", onTouchEnd, { passive: true });
    on(window, "keydown", onKeyDown);

    state.running = true;
    requestAnimationFrame((stamp) => {
      state.last = stamp;
      onReady?.();
      frame(stamp);
    });

    engine = {
      ok: true,
      points: cloud.count,
      get disperse() {
        return state.disperse;
      },
      get gust() {
        return state.gust;
      },
      setHover(active) {
        // Hover bursts the scene and stops the drift; leaving reassembles it (§3.2).
        state.disperseTarget = active ? 1 : 0;
        if (!pageMode) state.autoScroll = active ? 0 : 1;
      },
      dispose() {
        disposed = true;
        state.running = false;
        listeners.forEach(([target, type, handler, options]) =>
          target.removeEventListener(type, handler, options),
        );
        listeners = [];
        disposeTarget(gl, sceneTarget);
        disposeTarget(gl, blurA);
        disposeTarget(gl, blurB);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        canvasElement.remove();
      },
    };
  } catch (error) {
    console.warn(
      "[lilac-arbor] WebGL engine failed, using the painted fallback",
      error,
    );
    listeners.forEach(([target, type, handler, options]) =>
      target.removeEventListener(type, handler, options),
    );
    canvasElement.remove();
    return { ok: false, reason: String((error && error.message) || error) };
  }
  return engine;
}
