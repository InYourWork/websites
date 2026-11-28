import test from "node:test";
import assert from "node:assert/strict";
const values = new Map();
const storage = {
  getItem: (key) => values.get(key) ?? null,
  setItem: (key, value) => values.set(key, value),
};
globalThis.document = Object.assign(new EventTarget(), {
  documentElement: { dataset: { root: "./" } },
});
globalThis.window = Object.assign(new EventTarget(), {
  localStorage: storage,
  location: { href: "https://example.com/" },
});
const cart = await import("../src/content/cart.ts");
const product = {
  id: "sample",
  name: "Sample",
  price: "¥180",
  size: "30ml",
  image: "images/sample.jpg",
};

test("adding and changing quantities publishes immutable snapshots to subscribers", () => {
  cart.clearBag();
  let changes = 0;
  const stop = cart.subscribe(() => changes++);
  const empty = cart.readCart();
  cart.addToBag(product);
  const first = cart.readCart();
  cart.addToBag(product);
  const second = cart.readCart();
  assert.notEqual(first, empty);
  assert.deepEqual(empty, []);
  assert.notEqual(second, first);
  assert.equal(first[0].qty, 1);
  assert.equal(second[0].qty, 2);
  assert.deepEqual(cart.cartTotals(second), {
    subtotal: 360,
    symbol: "¥",
    count: 2,
  });
  cart.setQty(product.id, product.size, 0);
  assert.deepEqual(cart.readCart(), []);
  assert.equal(changes, 3);
  stop();
});
test("cross-tab events refresh storage and invalid records are rejected", () => {
  cart.addToBag(product);
  const key = [...values.keys()][0];
  let observed;
  const stop = cart.subscribe(() => {
    observed = cart.readCart();
  });
  values.set(
    key,
    JSON.stringify([{ ...product, qty: 4 }, null, { ...product, qty: -2 }]),
  );
  window.dispatchEvent(
    Object.assign(new Event("storage"), { key, storageArea: storage }),
  );
  assert.equal(observed.length, 1);
  assert.equal(observed[0].qty, 4);
  values.clear();
  window.dispatchEvent(
    Object.assign(new Event("storage"), { key: null, storageArea: storage }),
  );
  assert.deepEqual(observed, []);
  values.set(key, '{"invalid":true}');
  window.dispatchEvent(
    Object.assign(new Event("storage"), { key, storageArea: storage }),
  );
  assert.deepEqual(observed, []);
  values.set(key, "invalid JSON");
  window.dispatchEvent(
    Object.assign(new Event("storage"), { key, storageArea: storage }),
  );
  assert.deepEqual(observed, []);
  stop();
});
test("localized catalog replaces stored prices and removes missing products", () => {
  const items = cart.resolveCart(
    [
      { ...product, qty: 2 },
      { ...product, id: "deleted", qty: 1 },
    ],
    [{ ...product, name: "제품", price: "₩36,000" }],
  );
  assert.equal(items.length, 1);
  assert.equal(items[0].name, "제품");
  assert.deepEqual(cart.cartTotals(items), {
    subtotal: 72000,
    symbol: "₩",
    count: 2,
  });
});
test("deployment paths isolate bags while language and detail pages share them", async () => {
  values.clear();
  const load = async (path, root, name) => {
    window.location.href = `https://example.com${path}`;
    document.documentElement.dataset.root = root;
    return import(`../src/content/cart.ts?${name}`);
  };
  const first = await load("/sites/first/", "./", "first");
  first.addToBag(product);
  const detail = await load(
    "/sites/first/zh/products/sample/",
    "../../../",
    "detail",
  );
  assert.equal(detail.readCart()[0].qty, 1);
  const second = await load("/sites/second/", "./", "second");
  assert.deepEqual(second.readCart(), []);
  second.addToBag(product, 3);
  assert.equal(first.readCart()[0].qty, 1);
  let updates = 0;
  const stop = first.subscribe(() => updates++);
  const secondKey = [...values.keys()].find((key) =>
    key.endsWith("/sites/second/"),
  );
  assert.ok(secondKey);
  window.dispatchEvent(
    Object.assign(new Event("storage"), {
      key: secondKey,
      storageArea: storage,
    }),
  );
  assert.equal(updates, 0);
  stop();
});
test("storage denial falls back to a working in-memory bag", async () => {
  Object.defineProperty(window, "localStorage", {
    get() {
      throw new Error("denied");
    },
    configurable: true,
  });
  const isolated = await import("../src/content/cart.ts?denied");
  isolated.addToBag(product);
  isolated.addToBag(product);
  assert.equal(isolated.readCart()[0].qty, 2);
});
