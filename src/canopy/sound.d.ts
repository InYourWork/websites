export interface AmbientSound {
  readonly muted: boolean;
  setEnabled(enabled: boolean): Promise<boolean>;
  setHover(value: boolean): void;
  dispose(): void;
}

export function createAmbient(): AmbientSound;
