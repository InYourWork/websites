import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { load } from "./module.mjs";
const { DICT, LANGS, DEFAULT_LANG } = await load("src/data/i18n.ts");
const registry = JSON.parse(await readFile("src/pages/registry.json", "utf8"));
const { localePrefix, pagePath } = await load("src/content/routes.ts");
function shape(v) {
  return Array.isArray(v)
    ? v.map(shape)
    : v && typeof v === "object"
      ? Object.fromEntries(
          Object.keys(v)
            .sort()
            .map((k) => [k, shape(v[k])]),
        )
      : typeof v;
}
test("enabled dictionaries are complete with matching stable IDs", () => {
  for (const lang of LANGS) {
    const d = DICT[lang.code];
    assert.deepEqual(shape(d), shape(DICT[DEFAULT_LANG]));
    assert.deepEqual(
      d.prints.map((p) => p.id),
      DICT[DEFAULT_LANG].prints.map((p) => p.id),
    );
    assert.ok(d.metaDescription);
  }
});
test("default language uses root and content paths reject traversal", () => {
  assert.equal(localePrefix(DEFAULT_LANG), "");
  for (const lang of LANGS)
    if (lang.code !== DEFAULT_LANG)
      assert.equal(localePrefix(lang.code), lang.prefix + "/");
  const detail = registry.find((entry) => entry.id === "print");
  assert.equal(pagePath("print", "0"), detail.path.replace(":id", "0"));
  assert.throws(() => pagePath("print", "../x"));
});
test("template identity and language declarations match the template branch", async () => {
  const t = JSON.parse(await readFile("template.json", "utf8"));
  assert.equal(t.id, "3d-lanterns");
  assert.equal(t.branch, "templates/3d-lanterns");
  assert.equal(t.rendering, "static-generation");
  for (const l of LANGS) assert.ok(t.name[l.code] && t.description[l.code]);
});
