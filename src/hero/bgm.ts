/* ============================================================================
   BGM — single background-music integration point / 背景音乐唯一接入点
   ============================================================================

   STATUS: no finished track is shipped yet. 状态：本轮未内置任何成品音频。

   This module is intentionally the ONLY place that starts, loops or volumes the
   background music. Nothing here synthesises tones, chimes or melodies — it only plays a
   decoded audio file. If the file is missing the controller stays silent and inert, so the
   sound button can never emit the scattered "syllables" the visitor complained about.
   本模块是背景音乐启动 / 循环 / 音量的唯一入口，不合成任何音调、铃音或旋律，只播放音频
   文件。文件缺失时控制器保持静音且不发声，因此声音按钮绝不会再出现“零散音节”。

   NEXT ROUND — how to connect the user's MP3 / 下一轮接入用户 MP3 的方法
   1. Put the provided file at `media/bgm.mp3` in the project source root
      (same folder style as the other large media). 将用户提供的 MP3 放到项目源码根目录
      的 `media/bgm.mp3`（与站内其他大体积媒体同目录，上传由 website helper 处理）。
   2. Keep the path below as `./media/bgm.mp3`. Nothing else needs to change:
      `unlock()` pre-loads it after the first gesture and `toggle()` starts the loop.
      保持下方路径为 `./media/bgm.mp3`，无需其他改动：首次手势后 `unlock()` 预加载，
      `toggle()` 起播循环。
   3. If a different filename or folder is preferred, edit ONLY `BGM_URL` here (and note
      that `public/audio/bgm.mp3` would be referenced as `./audio/bgm.mp3`).
      若要换文件名或目录，只改下面的 `BGM_URL`（例如放 public/audio/ 则为 `./audio/bgm.mp3`）。

   Autoplay policy: the AudioContext stays suspended until a user gesture calls
   `resume()`. CanopyHero wires `unlock()` to the first pointer/key/wheel event and
   `toggle()` to the sound button.
   自动播放策略：AudioContext 在首次用户手势前保持 suspended；CanopyHero 把手势接到
   `unlock()`，把声音按钮接到 `toggle()`。 */

/** The one place the background track path is declared. / 背景音乐路径的唯一声明处。 */
export const BGM_URL = "./media/bgm.mp3";

/** Default playback level, kept low so music sits under the ambience. / 默认音量。 */
export const BGM_DEFAULT_VOLUME = 0.55;

export interface BgmController {
  /** Whether BGM is currently playing (not muted). / 当前是否在播放。 */
  playing: boolean;
  volume: number;
  /** True once a real audio file has been decoded. / 成功解码音频后为 true。 */
  available: boolean;
  toggle(): boolean;
  setVolume(v: number): void;
  /** Resume after user gesture – call once from first interaction. / 首次手势后调用一次。 */
  unlock(): void;
  dispose(): void;
}

export function createBgm(url: string = BGM_URL): BgmController {
  let context: AudioContext | null = null;
  let source: AudioBufferSourceNode | null = null;
  let gainNode: GainNode | null = null;
  let buffer: AudioBuffer | null = null;
  let loading: Promise<boolean> | null = null;
  let _playing = false;
  let _volume = BGM_DEFAULT_VOLUME;
  let _unlocked = false;

  function ensureContext(): boolean {
    if (context) return true;
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return false;
    context = new AC();
    gainNode = context.createGain();
    // Always start silent; the fade-in below decides when the listener hears anything.
    gainNode.gain.value = 0;
    gainNode.connect(context.destination);
    return true;
  }

  /** Load + decode the track once. Resolves false when no file is deployed yet.
      加载并解码一次；尚无音频文件时返回 false（保持静默）。 */
  function loadBuffer(): Promise<boolean> {
    if (buffer) return Promise.resolve(true);
    if (loading) return loading;
    if (!ensureContext()) return Promise.resolve(false);
    loading = (async () => {
      try {
        const resp = await fetch(url);
        if (!resp.ok) return false;
        const arrayBuf = await resp.arrayBuffer();
        if (!arrayBuf.byteLength) return false;
        buffer = await context!.decodeAudioData(arrayBuf);
        return true;
      } catch {
        // No track deployed yet — stay silent instead of falling back to synthesis.
        // 尚未部署音频文件：保持静默，绝不退回到合成音。
        buffer = null;
        return false;
      } finally {
        loading = null;
      }
    })();
    return loading;
  }

  function startPlayback() {
    if (!context || !buffer || !gainNode) return;
    stopPlayback();
    source = context.createBufferSource();
    source.buffer = buffer;
    source.loop = true; // seamless loop of the supplied track / 无缝循环
    source.connect(gainNode);
    source.start(0);
  }

  function stopPlayback() {
    if (source) {
      try {
        source.stop();
      } catch {}
      source = null;
    }
  }

  return {
    get playing() {
      return _playing;
    },
    get volume() {
      return _volume;
    },
    get available() {
      return Boolean(buffer);
    },

    toggle(): boolean {
      if (!_unlocked) return false;
      if (!_playing) {
        _playing = true;
        // Fade in only when a decoded track actually exists.
        // 仅在确实拿到已解码音频时才淡入。
        loadBuffer().then((ok) => {
          if (!ok) {
            // No MP3 deployed yet: report "not playing", keep silence.
            // 尚未部署 MP3：回报未播放，保持静默。
            _playing = false;
            return;
          }
          if (!_playing || !context || !gainNode) return;
          if (context.state === "suspended") context.resume();
          startPlayback();
          gainNode.gain.setTargetAtTime(_volume, context.currentTime, 0.4);
        });
        return _playing;
      }
      _playing = false;
      if (gainNode && context) {
        gainNode.gain.setTargetAtTime(0, context.currentTime, 0.2);
        window.setTimeout(stopPlayback, 400);
      }
      return false;
    },

    setVolume(v: number) {
      _volume = Math.max(0, Math.min(1, v));
      if (gainNode && context && _playing && buffer) {
        gainNode.gain.setTargetAtTime(_volume, context.currentTime, 0.1);
      }
    },

    unlock() {
      _unlocked = true;
      if (ensureContext()) loadBuffer();
    },

    dispose() {
      stopPlayback();
      buffer = null;
      if (context) {
        context.close().catch(() => {});
        context = null;
      }
    },
  };
}
