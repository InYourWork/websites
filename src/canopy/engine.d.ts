export interface CanopyEngine {
  ok: boolean;
  reason?: string;
  points?: number;
  readonly disperse: number;
  readonly gust: number;
  setHover?(active: boolean): void;
  dispose?(): void;
}

export interface CanopyEngineOptions {
  container: HTMLElement;
  sheetA: HTMLCanvasElement | HTMLImageElement;
  sheetB: HTMLCanvasElement | HTMLImageElement;
  terrain: HTMLCanvasElement;
  rayCanvases: Array<HTMLCanvasElement | HTMLImageElement>;
  reducedMotion?: boolean;
  /**
   * "page" drives the fly-through from document scroll; "wheel" is the original
   * single-screen demo behaviour. / “page”由文档滚动驱动，“wheel”为单屏 demo 行为。
   */
  scrollMode?: "page" | "wheel";
  onReady?: () => void;
  onIntroShown?: () => void;
}

export function createEngine(options: CanopyEngineOptions): CanopyEngine;
