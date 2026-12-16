import test from "node:test";
import assert from "node:assert/strict";
import { load } from "./module.mjs";
const { LocalCommerceProvider } = await load("src/commerce/providers/local.ts");
const { resolveSettings } = await load("src/commerce/config.ts");
const { createCommerceProvider } = await load("src/commerce/client.ts");
const { selectionLabels } = await load("src/content/selection-labels.ts");
const { DICT } = await load("src/data/i18n.ts");
const selected = {
  size: '11.7 × 16.5" (A3)',
  frame: "Unframed",
  paper: "Fine Art Paper",
  signature: "Signed and Numbered",
};
test("all four selections survive; only identical configurations merge", async () => {
  const p = new LocalCommerceProvider();
  const c = await p.createCart();
  let bag = await p.addLine(c.id, {
    productId: "0",
    quantity: 1,
    selections: selected,
  });
  assert.deepEqual(bag.lines[0].selections, selected);
  bag = await p.addLine(c.id, {
    productId: "0",
    quantity: 1,
    selections: { ...selected },
  });
  assert.equal(bag.lines.length, 1);
  assert.equal(bag.lines[0].quantity, 2);
  for (const selections of [
    { ...selected, paper: "Art Paper" },
    { ...selected, signature: "Unsigned" },
  ])
    bag = await p.addLine(c.id, { productId: "0", quantity: 1, selections });
  assert.equal(bag.lines.length, 3);
  for (const dict of Object.values(DICT))
    assert.ok(selectionLabels(selected, dict).includes(dict.frameV[0]));
  await assert.rejects(
    p.addLine(c.id, {
      productId: "0",
      quantity: 1,
      selections: { ...selected, frame: "unknown" },
    }),
  );
  await assert.rejects(
    p.addLine(c.id, { productId: "0", quantity: NaN, selections: selected }),
  );
  const result = await p.checkout(bag);
  assert.equal(result.orderId, undefined);
  assert.equal(result.redirectUrl, undefined);
  assert.match(result.message, /No order/);
  bag = await p.updateLine(c.id, bag.lines[0].id, 0);
  assert.equal(bag.lines.length, 2);
});
test("local is default; unknown and unfinished providers cannot activate", () => {
  assert.equal(resolveSettings({}).provider, "local");
  assert.throws(() => resolveSettings({ VITE_COMMERCE_PROVIDER: "typo" }));
  assert.throws(
    () =>
      createCommerceProvider(
        resolveSettings({ VITE_COMMERCE_PROVIDER: "shopify" }),
      ),
    /not available/,
  );
});

test("saved bags restore validated selections and reject stale or forged data", async () => {
  const values = new Map();
  globalThis.localStorage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
  try {
    const first = new LocalCommerceProvider();
    const cart = await first.createCart();
    await first.addLine(cart.id, {
      productId: "0",
      quantity: 2,
      selections: selected,
    });
    const key = [...values.keys()][0];
    const snapshot = JSON.parse(values.get(key));
    snapshot[0].unitPrice = { amount: 0, code: "USD" };
    snapshot.push({ productId: "missing", quantity: 1, selections: selected });
    values.set(key, JSON.stringify(snapshot));
    const second = new LocalCommerceProvider();
    const restored = await second.createCart();
    assert.equal(restored.lines.length, 1);
    assert.deepEqual(restored.lines[0].selections, selected);
    assert.equal(restored.lines[0].quantity, 2);
    assert.equal(restored.lines[0].unitPrice.amount, 60);
    await assert.rejects(
      second.updateLine(restored.id, restored.lines[0].id, NaN),
    );
    await assert.rejects(
      second.updateLine(restored.id, restored.lines[0].id, 1.5),
    );
    values.set(key, "broken JSON");
    assert.equal(
      (await new LocalCommerceProvider().createCart()).lines.length,
      0,
    );
  } finally {
    delete globalThis.localStorage;
  }
});
