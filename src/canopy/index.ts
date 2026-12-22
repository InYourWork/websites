/* Lilac Arbor canopy hero bootstrap: loads local sprite atlases, starts the WebGL
   engine, the 2D petal layer and the looping ambience file, and degrades to a painted
   poster whenever WebGL or motion is unavailable.
   紫藤花廊首屏装配：加载本地精灵图集，启动 WebGL 引擎、2D 花瓣层与循环环境音；
   当 WebGL 不可用或用户要求减少动效时，降级为静态花廊海报。
   All runtime art ships as local files (fonts are inlined in canopy.css), so the hero
   never issues an external network request. 素材全部同源，首屏不发起外部网络请求。 */

import { buildGodRays, buildSpriteSheets, buildTerrainMap } from "./assets.js";
import { createEngine } from "./engine.js";
import type { CanopyEngine } from "./engine.js";
import { clamp } from "./palette.js";
import { createPetals } from "./petals.js";
import type { PetalLayer } from "./petals.js";
import { createAmbient } from "./sound.js";
import type { AmbientSound } from "./sound.js";

export type CanopyMode = "on" | "fallback";

export interface CanopyController {
  mode: CanopyMode;
  setHover(active: boolean): void;
  toggleSound(): boolean;
  dispose(): void;
}

export interface CanopyOptions {
  /** Host element for the WebGL canvas. / WebGL 画布的挂载容器。 */
  container: HTMLElement;
  /** Optional 2D layer for drifting petals. / 可选的花瓣 2D 画布。 */
  petalsCanvas?: HTMLCanvasElement | null;
  /** Root prefix for same-origin assets, for example "../". / 同源资源根前缀。 */
  root: string;
  onMode?(mode: CanopyMode): void;
  onVisible?(): void;
}

const SPRITES = [
  "canopy/sheet_a.png",
  "canopy/sheet_b.png",
  "canopy/rays.png",
] as const;

/** Looping ambience, also offered as a download from the hero corner. /
 *  循环环境音，同时作为首屏右下角的下载目标。 */
export const AMBIENT_ASSET = "audio/canopy-ambient.mp3";

let sheetCache: Promise<LoadedSheets | null> | null = null;

interface LoadedSheets {
  sheetA: HTMLImageElement;
  sheetB: HTMLImageElement;
  rays: HTMLImageElement;
}

function loadImage(url: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const image = new Image();
    // Mark atlases CORS-clean even though they are same-origin, so texImage2D
    // never treats them as tainted cross-origin data on the WebGL texture.
    // 显式声明 crossOrigin，避免同源贴图被 WebGL 误判为跨源污染数据。
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.decoding = "async";
    image.src = url;
  });
}

/* One shared decode pass so remounts never refetch the atlases.
   共享一次解码，重复挂载不再重新请求贴图。 */
function loadSheets(root: string) {
  if (!sheetCache) {
    sheetCache = Promise.all(
      SPRITES.map((path) => loadImage(`${root}${path}`)),
    ).then(([sheetA, sheetB, rays]) =>
      sheetA && sheetB ? { sheetA, sheetB, rays: rays ?? sheetA } : null,
    );
  }
  return sheetCache;
}

const prefersReducedMotion = () =>
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function idleController(
  mode: CanopyMode,
  options: CanopyOptions,
  sound?: AmbientSound,
): CanopyController {
  options.onMode?.(mode);
  options.onVisible?.();
  return {
    mode,
    setHover() {},
    toggleSound: () => (sound ? sound.toggleMute() : false),
    dispose() {
      sound?.dispose();
    },
  };
}

export async function startCanopy(
  options: CanopyOptions,
): Promise<CanopyController> {
  const { container, petalsCanvas, root } = options;
  if (prefersReducedMotion()) {
    // Reduced motion: the poster carries the whole composition, nothing animates.
    // 减少动效：由静态海报承载画面，不启动任何循环。
    return idleController("fallback", options);
  }

  const authored = await loadSheets(root);
  if (!container.isConnected) return idleController("fallback", options);
  const procedural = authored ? null : buildSpriteSheets();
  const sheetA: HTMLCanvasElement | HTMLImageElement =
    authored?.sheetA ?? procedural!.sheetA;
  const sheetB: HTMLCanvasElement | HTMLImageElement =
    authored?.sheetB ?? procedural!.sheetB;
  const rayCanvases: Array<HTMLImageElement | HTMLCanvasElement> =
    authored?.rays ? [authored.rays] : buildGodRays();
  const terrain = buildTerrainMap();
  const ambient = createAmbient(`${root}${AMBIENT_ASSET}`);
  const petals: PetalLayer | null =
    petalsCanvas && typeof petalsCanvas.getContext === "function"
      ? createPetals(petalsCanvas)
      : null;

  let engine: CanopyEngine | null = null;
  let raf = 0;
  let running = true;
  let onScreen = true;

  const visibility = () => {
    const rect = container.getBoundingClientRect();
    onScreen =
      !document.hidden && rect.bottom > 0 && rect.top < window.innerHeight;
    if (running && onScreen && !raf) {
      raf = requestAnimationFrame(step);
    } else if (!onScreen && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  const step = (now: number) => {
    raf = 0;
    if (!running || !onScreen) return;
    petals?.draw(now, { gust: engine ? clamp(engine.gust, 0, 1) : 0 });
    raf = requestAnimationFrame(step);
  };

  engine = createEngine({
    container,
    sheetA,
    sheetB,
    terrain,
    rayCanvases,
    // The hero is the whole page, so the fly-through is driven by wheel / touch / keys
    // instead of native page scroll (no content sits below it).
    // 首屏即整页，改由滚轮/触控/方向键驱动穿越，不依赖页面原生滚动。
    scrollMode: "wheel",
    onIntroShown: () => {
      petals?.show();
      options.onVisible?.();
    },
  });

  if (!engine.ok) {
    engine.dispose?.();
    petals?.dispose();
    ambient.dispose();
    return idleController("fallback", options, ambient);
  }

  window.addEventListener("scroll", visibility, { passive: true });
  window.addEventListener("resize", visibility);
  document.addEventListener("visibilitychange", visibility);
  visibility();
  if (!raf) raf = requestAnimationFrame(step);
  options.onMode?.("on");

  return {
    mode: "on",
    setHover(active: boolean) {
      engine?.setHover?.(active);
      ambient.setHover(active);
    },
    toggleSound: () => ambient.toggleMute(),
    dispose() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      window.removeEventListener("scroll", visibility);
      window.removeEventListener("resize", visibility);
      document.removeEventListener("visibilitychange", visibility);
      engine?.dispose?.();
      petals?.dispose();
      ambient.dispose();
    },
  };
}
