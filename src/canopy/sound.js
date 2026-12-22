/* Ambient night-garden bed, synthesised with WebAudio instead of an inlined mp3
   loop (§3.2). It starts muted, is only created after a user gesture, and is muffled
   while the arrow button is hovered.
   环境夜园声景：用 WebAudio 实时合成替代规格中的 base64 音频循环。默认静音，
   仅在用户手势后创建，按钮悬停时自动闷音。

   IMPORTANT — there is no melody layer in this file any more.
   The previous build scheduled sparse triangle-wave chimes on a pentatonic scale. Those
   isolated attacks are exactly what the visitor heard as scattered "syllables", so the
   whole tonal path (SCALE, chime(), the nextChime scheduler and its animation frame
   loop) has been deleted. What is left is strictly non-tonal atmosphere: a very low sine
   drone plus a band-passed noise "breath of wind", which reads as wind rather than music.
   The finished background track arrives as an MP3 through the single hook documented in
   src/hero/bgm.ts — nothing melodic is synthesised here.
   重要：本文件不再合成任何旋律。上一版会在五声音阶上随机触发三角波铃音，那些零散音头
   正是用户听到的“音节”，因此整条调性链路（SCALE、chime()、nextChime 调度与
   requestAnimationFrame 循环）已整体删除。仅保留非调性氛围：极低正弦持续音与带通噪声
   风声，听感是“风”而不是“音乐”。成品背景音乐将以 MP3 形式通过 src/hero/bgm.ts 中
   唯一入口接入，本文件不合成任何旋律。 */

export function createAmbient() {
  let context = null;
  let master = null;
  let muffle = null;
  let enabled = false;
  let hovering = false;

  function noiseBuffer(sampleRate) {
    const length = Math.floor(sampleRate * 2);
    const buffer = new AudioBuffer({ length, sampleRate, numberOfChannels: 1 });
    const data = buffer.getChannelData(0);
    let lastValue = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      lastValue = (lastValue + 0.02 * white) / 1.02;
      data[i] = lastValue * 3.2;
    }
    return buffer;
  }

  function build() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;
    context = new AudioContextClass();
    master = context.createGain();
    master.gain.value = 0;
    muffle = context.createBiquadFilter();
    muffle.type = "lowpass";
    muffle.frequency.value = 12000;
    muffle.Q.value = 0.4;
    muffle.connect(master);
    master.connect(context.destination);

    // Low drone: the hill at night. / 低频持续音。
    for (const [frequency, gain] of [
      [55, 0.05],
      [82.41, 0.028],
      [110, 0.016],
    ]) {
      const oscillator = context.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      const level = context.createGain();
      level.gain.value = gain;
      oscillator.connect(level).connect(muffle);
      oscillator.start();
    }

    // Breath of air through the leaves. / 叶间风声（带通噪声）。
    const noise = context.createBufferSource();
    noise.buffer = noiseBuffer(context.sampleRate);
    noise.loop = true;
    const band = context.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 1400;
    band.Q.value = 0.7;
    const noiseGain = context.createGain();
    noiseGain.gain.value = 0.05;
    const lfo = context.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = context.createGain();
    lfoGain.gain.value = 0.03;
    lfo.connect(lfoGain).connect(noiseGain.gain);
    noise.connect(band).connect(noiseGain).connect(muffle);
    noise.start();
    lfo.start();

    // Chime scheduling removed on purpose — see the note at the top of this file.
    // 铃音调度已按要求移除，说明见文件顶部注释。
    return true;
  }

  function applyTarget() {
    if (!context) return;
    const target = enabled ? (hovering ? 0.45 : 1) : 0;
    master.gain.setTargetAtTime(target * 0.9, context.currentTime, 0.35);
    muffle.frequency.setTargetAtTime(hovering ? 700 : 12000, context.currentTime, 0.25);
  }

  return {
    get muted() {
      return !enabled;
    },
    toggleMute() {
      if (!context && !build()) return false;
      if (context.state === "suspended") context.resume();
      enabled = !enabled;
      applyTarget();
      return enabled;
    },
    setHover(value) {
      hovering = value;
      applyTarget();
    },
    dispose() {
      context?.close();
      context = null;
    },
  };
}
