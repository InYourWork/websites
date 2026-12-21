export interface PetalLayer {
  show(): void;
  draw(now: number, options?: { gust?: number }): void;
  dispose(): void;
}

export function createPetals(
  canvasElement: HTMLCanvasElement,
  options?: { reducedMotion?: boolean },
): PetalLayer;
