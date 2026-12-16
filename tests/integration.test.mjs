import test from "node:test";
import assert from "node:assert/strict";
import {
  trackSafely,
  getSdk,
  configureSdk,
  isSdkReady,
  unavailableSdk,
  SDK_GLOBAL_KEY,
  SDK_MODE,
} from "../src/integrations/sdk.js";

test("neutral default reports no backend and is not ready", async () => {
  configureSdk(null);
  delete globalThis[SDK_GLOBAL_KEY];
  const sdk = getSdk();
  assert.equal(sdk, unavailableSdk);
  assert.equal(sdk.mode, SDK_MODE);
  assert.equal(sdk.isBackend, false);
  assert.equal(sdk.ready(), false);
  assert.equal(await isSdkReady(), false);
});

test("programmatically configured backend is detected as ready", async () => {
  const fake = {
    isBackend: true,
    mode: "example",
    ready: () => true,
    submitLead: async () => ({ ok: true, code: "queued" }),
  };
  configureSdk(fake);
  assert.equal(getSdk(), fake);
  assert.equal(await isSdkReady(), true);
  configureSdk(null);
  assert.equal(await isSdkReady(), false);
});

test("runtime global injection resolves without a rebuild", async () => {
  configureSdk(null);
  const remote = {
    isBackend: true,
    ready: () => true,
    submitLead: () => ({ ok: true }),
  };
  globalThis[SDK_GLOBAL_KEY] = remote;
  assert.equal(getSdk(), remote);
  assert.equal(await isSdkReady(), true);
  const result = await getSdk().submitLead({
    email: "pioneer@example.com",
    locale: "en-US",
    source: "contact-study",
  });
  assert.equal(result.ok, true);
  delete globalThis[SDK_GLOBAL_KEY];
});

test("async readiness is awaited once and failures remain unavailable", async () => {
  for (const ready of [
    async () => false,
    async () => {
      throw new Error("offline");
    },
    () => {
      throw new Error("offline");
    },
  ]) {
    assert.equal(
      await isSdkReady({
        isBackend: true,
        ready,
        submitLead: () => ({ ok: true }),
      }),
      false,
    );
  }
  let probes = 0;
  assert.equal(
    await isSdkReady({
      isBackend: true,
      ready: async () => {
        probes++;
        return true;
      },
      submitLead: () => ({ ok: true }),
    }),
    true,
  );
  assert.equal(probes, 1);
  assert.equal(await isSdkReady({ isBackend: true, ready: () => true }), false);
});

test("analytics errors never reject business tracking", async () => {
  for (const track of [
    () => {
      throw new Error("offline");
    },
    async () => {
      throw new Error("offline");
    },
  ]) {
    await assert.doesNotReject(
      trackSafely({ track }, "contact_submit", { ok: true }),
    );
  }
  await assert.doesNotReject(trackSafely(null, "contact_submit"));
});
