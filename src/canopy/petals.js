/* Falling petals: a 2D canvas layer above the WebGL canopy and below the type.
   飘落花瓣：位于 WebGL 花幕之上、文字之下的 2D 画布层。
   Sprites are drawn procedurally at four blur levels so this layer needs no image files.
   花瓣精灵全部程序化绘制并预渲染四档模糊，此图层无需图片文件。 */

import { PETAL_COLORS, clamp, easeTo, lerp, rng } from "./palette.js";

const SPRITE = 64;
const PADDING = 20;
const BLURS = [0, 1.5, 4, 8];

/* A teardrop with a notched tip, drawn with two bezier curves.
   水滴形花瓣：两段贝塞尔构成，尖端带小缺口。 */
function petalPath(ctx, s) {
  ctx.beginPath();
  ctx.moveTo(0.04 * s, -0.44 * s);
  ctx.bezierCurveTo(0.36 * s, -0.3 * s, 0.34 * s, 0.28 * s, 0, 0.47 * s);
  ctx.bezierCurveTo(
    -0.34 * s,
    0.28 * s,
    -0.36 * s,
    -0.3 * s,
    -0.04 * s,
    -0.44 * s,
  );
  ctx.lineTo(0, -0.38 * s);
  ctx.closePath();
}

function buildSprites() {
  return PETAL_COLORS.map(([deep, light]) => {
    return BLURS.map((blur) => {
      const size = SPRITE + PADDING * 2;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (blur > 0) ctx.filter = `blur(${blur}px)`;
      ctx.translate(size / 2, size / 2);
      const gradient = ctx.createLinearGradient(0, -SPRITE / 2, 0, SPRITE / 2);
      // light at the tip, deep at the base / 尖端浅色，根部深色
      gradient.addColorStop(0, light);
      gradient.addColorStop(1, deep);
      ctx.fillStyle = gradient;
      petalPath(ctx, SPRITE);
      ctx.fill();
      ctx.filter = "none";
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = `${light}22`;
      petalPath(ctx, SPRITE * 0.8);
      ctx.fill();
      return canvas;
    });
  });
}

export function createPetals(canvasElement, { reducedMotion = false } = {}) {
  const ctx = canvasElement.getContext("2d");
  const size = PADDING * 2 + SPRITE;
  const sprites = buildSprites();
  const random = rng(31337);
  let width = 0;
  let height = 0;
  let dpr = 1;
  let petals = [];
  let pointer = { x: 0.5, y: 0.5, smoothX: 0.5, smoothY: 0.5 };
  let layerAlpha = 0;
  let visible = false;

  function spawn(initial) {
    const z = random();
    return {
      z,
      x: random() * width,
      // Recycled petals enter 60-330px above the top edge. / 回收花瓣从顶部上方重新进入。
      y: initial ? random() * height : -60 - random() * 270,
      size: 9 + z * z * 44,
      speed: 18 + z * 46 + random() * 10,
      swayAmplitude: lerp(14, 44, random()),
      swayRate: lerp(0.5, 1.4, random()),
      swayPhase: random() * Math.PI * 2,
      spin: (random() * 2 - 1) * 0.8,
      angle: random() * Math.PI * 2,
      flipRate: lerp(1.2, 3.4, random()),
      flip: random() * Math.PI * 2,
      colour: Math.floor(random() * PETAL_COLORS.length),
      // Blur level by depth: near petals are out of focus. / 按深度设置模糊，近处花瓣失焦。
      blur: z > 0.88 ? 3 : z > 0.72 ? 2 : z < 0.12 ? 1 : 0,
      drift: 0,
      vertical: 0,
    };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvasElement.width = Math.max(1, Math.round(width * dpr));
    canvasElement.height = Math.max(1, Math.round(height * dpr));
    canvasElement.style.width = `${width}px`;
    canvasElement.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Limit particles when reduced motion is requested. / 减少动效时限制粒子数量。
    let count = clamp(Math.round((width * height) / 18000), 30, 80);
    if (reducedMotion) count = Math.min(count, 24);
    petals = Array.from({ length: count }, () => spawn(true));
    petals.sort((a, b) => a.z - b.z);
  }

  function onPointerMove(event) {
    pointer.x = event.clientX / width;
    pointer.y = event.clientY / height;
  }

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  let last = performance.now();
  function draw(now, { gust = 0 } = {}) {
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    ctx.clearRect(0, 0, width, height);
    // Pointer parallax is smoothed at dt x 3. / 对光标视差进行平滑插值。
    pointer.smoothX = easeTo(pointer.smoothX, pointer.x, 3, dt);
    pointer.smoothY = easeTo(pointer.smoothY, pointer.y, 3, dt);
    if (visible) layerAlpha = easeTo(layerAlpha, 1, 1.2, dt);

    const mx = pointer.smoothX - 0.5;
    const my = pointer.smoothY - 0.5;
    ctx.globalAlpha = layerAlpha;
    for (const petal of petals) {
      // Gust pushes petals outward from the screen centre. / 阵风将花瓣从屏幕中心向外推开。
      if (gust > 0.001) {
        const awayX = petal.x / Math.max(width, 1) - 0.5;
        const awayY = petal.y / Math.max(height, 1) - 0.5;
        petal.drift = lerp(
          petal.drift,
          Math.sign(awayX) *
            260 *
            clamp(Math.abs(awayX) * 2.2, 0.15, 1) *
            (0.2 + petal.z) *
            gust,
          clamp(dt * 2.5, 0, 1),
        );
        petal.vertical = lerp(
          petal.vertical,
          -160 * clamp(Math.abs(awayY) * 2, 0.1, 1) * (0.2 + petal.z) * gust,
          clamp(dt * 2, 0, 1),
        );
      } else {
        petal.drift *= Math.max(0, 1 - dt * 2.2);
        petal.vertical *= Math.max(0, 1 - dt * 2.2);
      }

      petal.swayPhase += petal.swayRate * dt;
      petal.angle += petal.spin * dt;
      petal.flip += petal.flipRate * dt;
      // Falling is 60% faster while the gust is running. / 阵风期间加快花瓣下落。
      const fall = petal.speed * (1 + 0.6 * gust);
      petal.y += fall * dt + petal.vertical * dt;
      petal.x += petal.drift * dt;

      const sway = Math.sin(petal.swayPhase) * petal.swayAmplitude;
      const parallaxX = -(mx - 0.5) * 60 * (0.2 + petal.z);
      const parallaxY = -(my - 0.5) * 34 * (0.2 + petal.z);
      const flipScale = 0.25 + 0.75 * Math.abs(Math.cos(petal.flip));
      const alpha =
        (0.6 + petal.z * 0.4) * (0.55 + 0.45 * Math.abs(Math.cos(petal.flip)));

      // Recycle once a petal leaves the bottom or either side. / 花瓣离开底部或侧边后回收。
      if (
        petal.y - size > height ||
        petal.x < -size ||
        petal.x > width + size
      ) {
        Object.assign(petal, spawn(false));
        continue;
      }

      const sprite = sprites[petal.colour][petal.blur];
      ctx.save();
      ctx.globalAlpha = layerAlpha * alpha;
      ctx.translate(petal.x + sway + parallaxX, petal.y + parallaxY);
      ctx.rotate(petal.angle);
      ctx.scale(flipScale, 1);
      ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  return {
    show() {
      visible = true;
    },
    draw,
    dispose() {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      ctx.clearRect(0, 0, width, height);
    },
  };
}
