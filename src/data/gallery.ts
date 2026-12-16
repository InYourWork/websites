import catalog from "./catalog.json";

export interface Print {
  t: string; // title / 标题
  a: string; // artist / 作者
  y: number; // year / 年份
  p: number; // price / 价格
  d: string; // short description / 简述
  desc: string; // full description / 完整描述
}
export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface Sel {
  Paper: number;
  Size: number;
  Signature: number;
  Frame: number;
}

const { asset, geometry, descSuffix, opts } = catalog;

export const ASSET =
  typeof document === "undefined"
    ? asset.url
    : new URL(
        asset.url,
        new URL(
          document.documentElement.dataset.siteRoot ?? "./",
          document.baseURI,
        ),
      ).href;
export const SHEET_W = asset.sheet.w;
export const SHEET_H = asset.sheet.h;
export const COLS = asset.cols;
export const ROWS = asset.rows;
export const INSET = asset.inset;

export const PRINTS: Print[] = catalog.prints.map((o) => ({
  ...o,
  desc: o.d + descSuffix,
}));
export const OPTS: Record<keyof Sel, string[]> = opts;

export const cellRect = (i: number): Rect => {
  const c = i % COLS.length,
    r = Math.floor(i / COLS.length);
  return {
    x: COLS[c][0] + INSET,
    y: ROWS[r][0] + INSET,
    w: COLS[c][1] - COLS[c][0] - 2 * INSET,
    h: ROWS[r][1] - ROWS[r][0] - 2 * INSET,
  };
};

// WebGL geometry (world units). / WebGL 几何（世界单位）。
export const PW = geometry.pw;
export const PH = (geometry.pw * geometry.phRatio[0]) / geometry.phRatio[1];
export const PY = geometry.py;
export const R = geometry.r;
export const RIN = geometry.rin;
export const H = geometry.h;
export const STEP = (2 * Math.PI) / geometry.outerSegments;

const mm = (q: string): MediaQueryList | undefined =>
  typeof matchMedia !== "undefined" ? matchMedia(q) : undefined;

export const RM = mm("(prefers-reduced-motion: reduce)")?.matches ?? false;
const SMALL = mm(
  "(max-width:819px), (orientation:portrait) and (max-width:1100px), (orientation:landscape) and (max-height:500px)",
);
export const isSmall = (): boolean => SMALL?.matches ?? false;
