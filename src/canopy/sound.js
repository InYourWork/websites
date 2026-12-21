/* Ambient night-garden bed, synthesised with WebAudio instead of an inlined mp3
   loop (§3.2). It starts muted, is only created after a user gesture, and is muffled
   while the arrow button is hovered.
   环境夜园声景：用 WebAudio 实时合成替代规格中的 base64 音频循环。默认静音，
   仅在用户手势后创建，按钮悬停时自动闷音。 */

const SCALE = [220, 261.63, 293.66, 349.23, 392, 523.25];

export function createAmbient() {
  let context = null;
  let master = null;
  let muffle = null;
  let enabled = false;
  let hovering = false;
  let nextChime = 0;
  let frame = 0;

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

    // Sparse chimes, like distant light flickering. / 稀疏铃音。
    nextChime = context.currentTime + 1.5;
    return true;
  }

  function chime(at) {
    const oscillator = context.createOscillator();
    oscillator.type = "triangle";
    const fundamental = SCALE[Math.floor(Math.random() * SCALE.length)];
    oscillator.frequency.value = fundamental * (Math.random() < 0.3 ? 2 : 1);
    const level = context.createGain();
    level.gain.setValueAtTime(0.0001, at);
    level.gain.exponentialRampToValueAtTime(0.05, at + 0.02);
    level.gain.exponentialRampToValueAtTime(0.0001, at + 2.6);
    oscillator.connect(level).connect(muffle);
    oscillator.start(at);
    oscillator.stop(at + 2.8);
  }

  function tick() {
    if (!context || !enabled) return;
    if (context.currentTime > nextChime) {
      chime(nextChime);
      nextChime += 1.6 + Math.random() * 3.4;
    }
    frame = requestAnimationFrame(tick);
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
      if (enabled) tick();
      else cancelAnimationFrame(frame);
      return enabled;
    },
    setHover(value) {
      hovering = value;
      applyTarget();
    },
    dispose() {
      cancelAnimationFrame(frame);
      context?.close();
      context = null;
    },
  };
}
