import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import ts from "typescript";
const text = await readFile(
  new URL("../src/hero/bgm.ts", import.meta.url),
  "utf8",
);
const { outputText } = ts.transpileModule(text, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
});
const { createBgm, BGM_URL } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);

test("background track ships in the public output tree", async () => {
  await access(new URL(`../public/${BGM_URL}`, import.meta.url));
});

test("playback reports failures, ignores stale requests and releases resources", async () => {
  const previousWindow = globalThis.window;
  const previousFetch = globalThis.fetch;
  const sources = [];
  let resolveFetch;
  let rejectResume = false;
  class AudioContext {
    destination = {};
    currentTime = 0;
    state = "suspended";
    createGain() {
      return { gain: { value: 0, setTargetAtTime() {} }, connect() {} };
    }
    createBufferSource() {
      const source = {
        stopped: false,
        connect() {},
        disconnect() {},
        start() {},
        stop() {
          this.stopped = true;
        },
      };
      sources.push(source);
      return source;
    }
    async decodeAudioData() {
      return {};
    }
    async resume() {
      if (rejectResume) throw new Error("blocked");
      this.state = "running";
    }
    async close() {
      this.state = "closed";
    }
  }
  const response = { ok: true, arrayBuffer: async () => new ArrayBuffer(1) };
  globalThis.window = { AudioContext };
  globalThis.fetch = async () => response;
  try {
    const bgm = createBgm();
    assert.equal(await bgm.setPlaying(true), true);
    assert.equal(bgm.playing, true);
    assert.equal(await bgm.setPlaying(false), false);
    assert.equal(sources.at(-1).stopped, true);
    assert.equal(await bgm.setPlaying(true), true);
    bgm.dispose();
    assert.equal(bgm.playing, false);
    assert.equal(sources.at(-1).stopped, true);
    assert.equal(await bgm.setPlaying(true), false);

    globalThis.fetch = () =>
      new Promise((resolve) => {
        resolveFetch = resolve;
      });
    const pending = createBgm();
    const first = pending.setPlaying(true);
    await pending.setPlaying(false);
    const count = sources.length;
    resolveFetch(response);
    assert.equal(await first, false);
    assert.equal(sources.length, count);
    pending.dispose();

    const disposed = createBgm();
    const request = disposed.setPlaying(true);
    disposed.dispose();
    resolveFetch(response);
    assert.equal(await request, false);
    assert.equal(disposed.available, false);
    assert.equal(sources.length, count);

    globalThis.fetch = async () => ({ ok: false });
    const missing = createBgm();
    assert.equal(await missing.setPlaying(true), false);
    assert.equal(missing.playing, false);
    missing.dispose();
    globalThis.fetch = async () => response;
    rejectResume = true;
    const blocked = createBgm();
    assert.equal(await blocked.setPlaying(true), false);
    assert.equal(blocked.playing, false);
    blocked.dispose();
  } finally {
    globalThis.window = previousWindow;
    globalThis.fetch = previousFetch;
  }
});

test("ambient sound handles unavailable audio, resume failures and disposal", async () => {
  const { createAmbient } = await import("../src/canopy/sound.js");
  const previousWindow = globalThis.window;
  const previousBuffer = globalThis.AudioBuffer;
  let rejectResume = true;
  const parameter = () => ({ value: 0, setTargetAtTime() {} });
  const node = () => ({
    gain: parameter(),
    frequency: parameter(),
    Q: parameter(),
    connect(target) {
      return target;
    },
    start() {},
  });
  class AudioContext {
    sampleRate = 8;
    currentTime = 0;
    state = "suspended";
    destination = {};
    createGain = node;
    createBiquadFilter = node;
    createOscillator = node;
    createBufferSource = node;
    async resume() {
      if (rejectResume) throw new Error("blocked");
      this.state = "running";
    }
    async close() {
      this.state = "closed";
    }
  }
  globalThis.AudioBuffer = class {
    getChannelData() {
      return new Float32Array(16);
    }
  };
  try {
    globalThis.window = {};
    const unsupported = createAmbient();
    assert.equal(await unsupported.setEnabled(true), false);
    unsupported.dispose();
    globalThis.window = { AudioContext };
    const sound = createAmbient();
    assert.equal(await sound.setEnabled(true), false);
    assert.equal(sound.muted, true);
    rejectResume = false;
    assert.equal(await sound.setEnabled(true), true);
    assert.equal(sound.muted, false);
    assert.equal(await sound.setEnabled(false), false);
    assert.equal(sound.muted, true);
    const pending = sound.setEnabled(true);
    sound.dispose();
    assert.equal(await pending, false);
    assert.equal(await sound.setEnabled(true), false);
    assert.equal(sound.muted, true);
  } finally {
    globalThis.window = previousWindow;
    globalThis.AudioBuffer = previousBuffer;
  }
});
