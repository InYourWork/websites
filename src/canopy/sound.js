/* Ambient bed: the looping mp3 from the Lilac Arbor reference, shipped as a local file
   in public/audio instead of an inlined base64 payload. It starts muted, is only created
   after a user gesture, fades through a GainNode and is muffled by a low-pass filter
   while the arrow button is hovered. The same file sits behind the download link beside
   the sound toggle.
   环境声景：沿用 Lilac Arbor 参考稿的循环 mp3，作为本地文件放在 public/audio，
   不再内联 base64。默认静音，仅在用户手势后创建，经 GainNode 淡入淡出，
   悬停箭头按钮时由低通滤波器闷音；同一文件同时作为声音开关旁的下载目标。 */

export function createAmbient(src) {
  let element = null;
  let context = null;
  let source = null;
  let master = null;
  let muffle = null;
  let enabled = false;
  let hovering = false;
  let pauseTimer = 0;

  function stopSilenceTimer() {
    if (pauseTimer) {
      window.clearTimeout(pauseTimer);
      pauseTimer = 0;
    }
  }

  function build() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;
    context = new AudioContextClass();
    element = new Audio(src);
    element.loop = true;
    element.preload = "auto";
    source = context.createMediaElementSource(element);
    master = context.createGain();
    master.gain.value = 0;
    muffle = context.createBiquadFilter();
    muffle.type = "lowpass";
    muffle.frequency.value = 20000;
    muffle.Q.value = 1;
    source.connect(muffle).connect(master);
    master.connect(context.destination);
    return true;
  }

  function applyTarget() {
    if (!context || !master || !muffle) return;
    const target = enabled ? (hovering ? 0.45 : 1) : 0;
    master.gain.setTargetAtTime(target * 0.9, context.currentTime, 0.35);
    muffle.frequency.setTargetAtTime(
      hovering ? 700 : 20000,
      context.currentTime,
      0.25,
    );
    // Let the fade finish before pausing the media element, so muting never clicks.
    // 等淡出结束后再暂停媒体元素，避免静音时出现爆音。
    stopSilenceTimer();
    if (!enabled && element) {
      pauseTimer = window.setTimeout(() => {
        pauseTimer = 0;
        element?.pause();
      }, 1400);
    }
  }

  function play() {
    if (!element) return;
    const started = element.play();
    if (started && typeof started.catch === "function") {
      started.catch(() => {});
    }
  }

  return {
    get muted() {
      return !enabled;
    },
    toggleMute() {
      if (!context && !build()) return false;
      if (context.state === "suspended") context.resume();
      enabled = !enabled;
      if (enabled) {
        stopSilenceTimer();
        play();
      }
      applyTarget();
      return enabled;
    },
    setHover(value) {
      hovering = value;
      applyTarget();
    },
    dispose() {
      stopSilenceTimer();
      enabled = false;
      if (element) {
        element.pause();
        element.removeAttribute("src");
        element.load();
      }
      source?.disconnect();
      muffle?.disconnect();
      master?.disconnect();
      context?.close();
      element = null;
      source = null;
      master = null;
      muffle = null;
      context = null;
    },
  };
}
