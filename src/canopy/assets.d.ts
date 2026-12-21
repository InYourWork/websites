export const COLS: number;
export const ROWS: number;
export const SHEET_W: number;
export const SHEET_H: number;
export function buildSpriteSheets(): {
  sheetA: HTMLCanvasElement;
  sheetB: HTMLCanvasElement;
};
export function buildTerrainMap(
  width?: number,
  height?: number,
): HTMLCanvasElement;
export function buildDust(size?: number): HTMLCanvasElement;
export function buildGodRays(
  width?: number,
  height?: number,
): HTMLCanvasElement[];
