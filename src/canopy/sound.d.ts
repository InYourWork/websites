export interface AmbientSound {
  readonly muted: boolean;
  toggleMute(): boolean;
  setHover(value: boolean): void;
  dispose(): void;
}

export function createAmbient(src: string): AmbientSound;
