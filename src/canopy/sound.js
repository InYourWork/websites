/* Quiet wind ambience synthesized after a user gesture. Music playback is handled separately in src/hero/bgm.ts.
   用户交互后合成轻柔风声；背景音乐由 src/hero/bgm.ts 独立播放。 */

export function createAmbient() {
  let context = null;
  let master = null;
  let muffle = null;
  let enabled = false;
  let hovering = false;
  let disposed = false;
  let generation = 0;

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

    return true;
  }

  function applyTarget() {
    if (!context) return;
    const target = enabled ? (hovering ? 0.45 : 1) : 0;
    master.gain.setTargetAtTime(target * 0.9, context.currentTime, 0.35);
    muffle.frequency.setTargetAtTime(
      hovering ? 700 : 12000,
      context.currentTime,
      0.25,
    );
  }

  return {
    get muted() {
      return !enabled;
    },
    async setEnabled(value) {
      const request = ++generation;
      if (disposed) return false;
      if (!value) {
        enabled = false;
        applyTarget();
        return false;
      }
      try {
        if (!context && !build()) return false;
        await context.resume();
        if (disposed || request !== generation) return false;
        enabled = context.state === "running";
        applyTarget();
        return enabled;
      } catch {
        if (!disposed && request === generation) {
          enabled = false;
          applyTarget();
        }
        return false;
      }
    },
    setHover(value) {
      hovering = value;
      applyTarget();
    },
    dispose() {
      disposed = true;
      enabled = false;
      generation++;
      void context?.close().catch(() => {});
      context = null;
    },
  };
}
