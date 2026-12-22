import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { resolve, relative } from "node:path";
const root = new URL("../", import.meta.url);
const config = JSON.parse(
  await readFile(new URL("src/content/config.json", root), "utf8"),
);
const contents = await Promise.all(
  config.locales.map(async ({ code }) =>
    JSON.parse(
      await readFile(new URL(`src/content/locales/${code}.json`, root), "utf8"),
    ),
  ),
);
const manifest = JSON.parse(
  await readFile(new URL("template.json", root), "utf8"),
);
const registry = JSON.parse(
  await readFile(new URL("src/pages/registry.json", root), "utf8"),
);
const registryIds = new Set(registry.map((item) => item.id));

test("all referenced photographs exist locally and have provenance", async () => {
  const credits = JSON.parse(
    await readFile(new URL("ASSET-CREDITS.json", root), "utf8"),
  );
  for (const content of contents)
    for (const item of [content.hero, ...content.work.items]) {
      assert.ok(item.imageAlt?.trim());
      const base = resolve(new URL("public/", root).pathname);
      const file = resolve(base, item.image);
      assert.ok(!relative(base, file).startsWith(".."));
      await access(file);
      assert.ok(
        credits.some(
          (credit) =>
            credit.file === `public/${item.image}` &&
            credit.source &&
            credit.license &&
            credit.licenseUrl,
        ),
      );
    }
});
test("hero display fonts ship locally so the canopy needs no font request", async () => {
  // The @font-face rules in src/styles/canopy.css inline these two files as data URIs.
  // src/styles/canopy.css 的 @font-face 内联这两个文件，首屏不请求外部字体。
  for (const file of ["antonio.woff2", "manrope.woff2"]) {
    const font = new URL(`public/fonts/${file}`, root);
    await access(font);
    const css = await readFile(new URL("src/styles/canopy.css", root), "utf8");
    const encoded = (await readFile(font)).toString("base64");
    assert.ok(css.includes(encoded), `font is not inlined: ${file}`);
  }
});
test("project identifiers and navigation targets remain unambiguous", () => {
  for (const content of contents) {
    assert.equal(
      new Set(content.work.items.map((item) => item.id)).size,
      content.work.items.length,
    );
    for (const link of content.nav) {
      assert.ok(link.label && link.href);
      if (link.page)
        assert.ok(registryIds.has(link.page), `unknown page: ${link.page}`);
    }
    for (const item of content.work.items)
      assert.ok(item.name && item.category && item.deliverables.length);
  }
});
test("template declares static output and no unavailable backend capability", async () => {
  assert.equal(manifest.stack, "react-vite");
  assert.equal(manifest.outputDirectory, "dist");
  assert.deepEqual(manifest.requiredRuntimeCapabilities, []);
  await access(new URL(manifest.contentEntry, root));
  await access(new URL(manifest.styleEntry, root));
  const business = JSON.parse(
    await readFile(new URL("src/content/business.json", root), "utf8"),
  );
  assert.ok(
    business.email === null ||
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(business.email),
  );
});
