export const PALETTE: Record<string, string>;
export const PETAL_COLORS: Array<[string, string]>;
export const clamp: (value: number, low: number, high: number) => number;
export const lerp: (a: number, b: number, t: number) => number;
export const smoothstep: (t: number) => number;
export const easeTo: (
  current: number,
  target: number,
  rate: number,
  dt: number,
) => number;
export function rng(seed: number): () => number;
export function valueNoise(x: number, y: number, seed?: number): number;
export function fbm(x: number, y: number, seed?: number): number;
export function valueNoiseTiledY(
  x: number,
  y: number,
  period: number,
  seed?: number,
): number;
export function fbmTiledY(
  x: number,
  y: number,
  period: number,
  seed?: number,
): number;
export const DEPTH: number;
export function floorY(u: number, z: number): number;
export const pathY: (z: number) => number;
export const pathX: (z: number) => number;
