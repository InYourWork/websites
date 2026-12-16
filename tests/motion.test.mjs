import test from "node:test";
import assert from "node:assert/strict";
import { initMotion, counterTarget } from "../src/motion.ts";

test("reduced motion leaves static content visible without motion classes", () => {
  const original = globalThis.window;
  globalThis.window = { matchMedia: () => ({ matches: true }) };
  try {
    // No document is needed: reduced motion must not hide static content.
    // 无需 document：减少动态效果时不得隐藏静态内容。
    assert.doesNotThrow(() => initMotion()());
  } finally {
    if (original === undefined) delete globalThis.window;
    else globalThis.window = original;
  }
});

test("formatted values stay intact while plain integers can animate", () => {
  for (const value of [
    "3.5",
    "1,200",
    "1200+",
    "001",
    "N/A",
    "",
    "9007199254740992",
  ])
    assert.equal(counterTarget(value), null);
  assert.equal(counterTarget("1200"), 1200);
  assert.equal(counterTarget("0"), 0);
});
