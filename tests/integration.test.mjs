import test from "node:test";
import assert from "node:assert/strict";
import {
  getSdk,
  configureSdk,
  isSdkReady,
  unavailableSdk,
  SDK_GLOBAL_KEY,
  SDK_MODE,
} from "../src/integrations/sdk.js";

test("neutral default reports no backend and is not ready", () => {
  configureSdk(null);
  delete globalThis[SDK_GLOBAL_KEY];
  const sdk = getSdk();
  assert.equal(sdk, unavailableSdk);
  assert.equal(sdk.mode, SDK_MODE);
  assert.equal(sdk.isBackend, false);
  assert.equal(sdk.ready(), false);
  assert.equal(isSdkReady(), false);
});

test("programmatically configured backend is detected as ready", () => {
  const fake = {
    isBackend: true,
    mode: "example",
    ready: () => true,
    submitLead: async () => ({ ok: true, code: "queued" }),
  };
  configureSdk(fake);
  assert.equal(getSdk(), fake);
  assert.equal(isSdkReady(), true);
  configureSdk(null);
  assert.equal(isSdkReady(), false);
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
  assert.equal(isSdkReady(), true);
  const result = await getSdk().submitLead({
    email: "pioneer@example.com",
    locale: "en-US",
    source: "contact-study",
  });
  assert.equal(result.ok, true);
  delete globalThis[SDK_GLOBAL_KEY];
});
