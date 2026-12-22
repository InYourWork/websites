/** Local music asset, resolved against the site's root. / 相对站点根目录解析的本地音轨。 */
export const BGM_URL = "audio/bgm.mp3";
export const BGM_DEFAULT_VOLUME = 0.55;

export interface BgmController {
  readonly playing: boolean;
  readonly available: boolean;
  readonly volume: number;
  setPlaying(enabled: boolean): Promise<boolean>;
  setVolume(value: number): void;
  dispose(): void;
}

export function createBgm(url: string = BGM_URL): BgmController {
  let context: AudioContext | null = null;
  let source: AudioBufferSourceNode | null = null;
  let gain: GainNode | null = null;
  let buffer: AudioBuffer | null = null;
  let loading: Promise<AudioBuffer | null> | null = null;
  let disposed = false;
  let generation = 0;
  let playing = false;
  let volume = BGM_DEFAULT_VOLUME;
  const abort = new AbortController();

  function stop() {
    source?.stop();
    source?.disconnect();
    source = null;
    playing = false;
  }

  function load(audioContext: AudioContext) {
    if (buffer) return Promise.resolve(buffer);
    if (!loading) {
      loading = (async () => {
        try {
          const response = await fetch(url, { signal: abort.signal });
          if (!response.ok) return null;
          const decoded = await audioContext.decodeAudioData(
            await response.arrayBuffer(),
          );
          if (disposed) return null;
          buffer = decoded;
          return decoded;
        } catch {
          return null;
        } finally {
          loading = null;
        }
      })();
    }
    return loading;
  }

  return {
    get playing() {
      return playing;
    },
    get available() {
      return buffer !== null;
    },
    get volume() {
      return volume;
    },
    async setPlaying(enabled) {
      const request = ++generation;
      if (disposed) return false;
      if (!enabled) {
        stop();
        return false;
      }
      try {
        if (!context) {
          const AudioContextClass =
            window.AudioContext ||
            (window as Window & { webkitAudioContext?: typeof AudioContext })
              .webkitAudioContext;
          if (!AudioContextClass) return false;
          context = new AudioContextClass();
          gain = context.createGain();
          gain.gain.value = volume;
          gain.connect(context.destination);
        }
        // Resume within the click gesture, before any network await. / 在点击手势内恢复音频，再等待网络。
        const resumed = context.resume();
        const [decoded] = await Promise.all([load(context), resumed]);
        if (disposed || request !== generation) return false;
        if (!decoded || context.state !== "running") {
          stop();
          return false;
        }
        stop();
        source = context.createBufferSource();
        source.buffer = decoded;
        source.loop = true;
        source.connect(gain!);
        source.start();
        playing = true;
        return true;
      } catch {
        if (!disposed && request === generation) stop();
        return false;
      }
    },
    setVolume(value) {
      if (!Number.isFinite(value)) return;
      volume = Math.max(0, Math.min(1, value));
      if (gain && context)
        gain.gain.setTargetAtTime(volume, context.currentTime, 0.1);
    },
    dispose() {
      disposed = true;
      generation++;
      abort.abort();
      stop();
      buffer = null;
      void context?.close().catch(() => {});
      context = null;
    },
  };
}
