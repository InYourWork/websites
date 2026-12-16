import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const catalog = JSON.parse(
  await readFile(new URL("../src/data/catalog.json", import.meta.url), "utf8"),
);

import { load } from "./module.mjs";
const { cellRect } = await load("src/data/gallery.ts");

test("catalog has well-formed print records", () => {
  assert.ok(
    catalog.prints.length > 0 &&
      catalog.prints.length <=
        catalog.asset.cols.length * catalog.asset.rows.length,
  );
  const titles = new Set(),
    artists = new Set();
  for (const p of catalog.prints) {
    assert.equal(typeof p.t, "string");
    assert.ok(p.t.length);
    assert.equal(typeof p.a, "string");
    assert.ok(p.a.length);
    assert.equal(typeof p.d, "string");
    assert.ok(p.d.length);
    assert.ok(
      Number.isInteger(p.y) && p.y > 1900 && p.y <= 2100,
      `year ${p.y}`,
    );
    assert.ok(p.p > 0, `price ${p.p}`);
    titles.add(p.t);
    artists.add(p.a);
  }
});

test("sheet crops stay in bounds and each cell is distinct", () => {
  const { w, h } = catalog.asset.sheet;
  const seen = new Set();
  for (let i = 0; i < catalog.prints.length; i++) {
    const r = cellRect(i);
    assert.ok(r.w > 0 && r.h > 0, `cell ${i} positive`);
    assert.ok(r.x >= 0 && r.y >= 0, `cell ${i} non-negative origin`);
    assert.ok(r.x + r.w <= w, `cell ${i} within width`);
    assert.ok(r.y + r.h <= h, `cell ${i} within height`);
    seen.add(`${r.x},${r.y}`);
  }
  assert.equal(seen.size, catalog.prints.length, "sheet cells are distinct");
});

test("artwork is a self-hosted relative asset, never an external hot-link", () => {
  const url = catalog.asset.url;
  assert.ok(
    !/^https?:\/\//i.test(url),
    `asset must not be a remote URL: ${url}`,
  );
  assert.ok(
    url.startsWith("./"),
    `asset must be a relative self-hosted path: ${url}`,
  );
  assert.ok(
    /\.(png|jpe?g|webp)$/i.test(url),
    `asset must be an image file: ${url}`,
  );
});

test("options and accordions are complete", () => {
  for (const k of ["Paper", "Size", "Signature", "Frame"]) {
    assert.ok(Array.isArray(catalog.opts[k]) && catalog.opts[k].length > 0, k);
  }
  assert.equal(catalog.opts.Size.length, 4);
  assert.equal(catalog.acc.length, 3);
  for (const a of catalog.acc) {
    assert.ok(a.h);
    assert.ok(a.body);
  }
});

test("print crop uses relative geometry so container resizing preserves the selected cell", async () => {
  const { cropStyle } = await load("src/utils/crop-style.ts");
  for (let i = 0; i < catalog.prints.length; i++) {
    const crop = cellRect(i);
    const style = cropStyle(i);
    const size = style.backgroundSize.split(" ").map(parseFloat);
    const position = style.backgroundPosition.split(" ").map(parseFloat);
    assert.ok(
      style.backgroundSize.split(" ").every((value) => value.endsWith("%")),
    );
    assert.ok(
      style.backgroundPosition.split(" ").every((value) => value.endsWith("%")),
    );
    for (const [width, height] of [
      [378, 514],
      [350, 476],
      [720, 980],
    ]) {
      const rendered = [(width * size[0]) / 100, (height * size[1]) / 100];
      const offset = [
        ((width - rendered[0]) * position[0]) / 100,
        ((height - rendered[1]) * position[1]) / 100,
      ];
      assert.ok(Math.abs(offset[0] + (crop.x * width) / crop.w) < 1e-8);
      assert.ok(Math.abs(offset[1] + (crop.y * height) / crop.h) < 1e-8);
    }
  }
});
