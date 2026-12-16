import { ASSET, SHEET_W, SHEET_H, cellRect } from "../data/gallery";
export function cropStyle(i: number) {
  const r = cellRect(i);
  return {
    backgroundImage: `url("${typeof document === "undefined" ? "__SITE_ROOT__" + ASSET.replace(/^\.\//, "") : ASSET}")`,
    backgroundSize: `${(SHEET_W / r.w) * 100}% ${(SHEET_H / r.h) * 100}%`,
    backgroundPosition: `${(r.x / (SHEET_W - r.w)) * 100}% ${(r.y / (SHEET_H - r.h)) * 100}%`,
    backgroundRepeat: "no-repeat",
  };
}
