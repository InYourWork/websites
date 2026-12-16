import {
  mkdtemp,
  cp,
  symlink,
  readFile,
  writeFile,
  rm,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
const fixture = await mkdtemp(join(tmpdir(), "lanterns-edits-"));
const read = async (path) =>
  JSON.parse(await readFile(join(fixture, path), "utf8"));
const write = async (path, value) =>
  writeFile(join(fixture, path), JSON.stringify(value));
const verify = () => {
  for (const command of ["test", "build"]) {
    const result = spawnSync("pnpm", [command], {
      cwd: fixture,
      encoding: "utf8",
    });
    assert.equal(
      result.status,
      0,
      `${command}: ${result.stdout}${result.stderr}`,
    );
  }
};
try {
  for (const path of [
    "src",
    "scripts",
    "tests",
    "public",
    "package.json",
    "tsconfig.json",
    "vite.config.ts",
    "index.html",
    "template.json",
  ])
    await cp(resolve(path), join(fixture, path), { recursive: true });
  await symlink(resolve("node_modules"), join(fixture, "node_modules"), "dir");
  const config = await read("src/content/config.json");
  const alternate =
    config.locales.find((l) => l.code !== config.defaultLocale) ??
    config.locales[0];
  config.defaultLocale = alternate.code;
  await write("src/content/config.json", config);
  verify();
  assert.ok(
    (await readFile(join(fixture, "dist/index.html"), "utf8")).includes(
      `lang="${alternate.code}"`,
    ),
  );
  for (const locale of config.locales)
    if (locale.code !== alternate.code)
      await rm(join(fixture, `src/content/locales/${locale.code}.json`));
  config.locales = [alternate];
  await write("src/content/config.json", config);
  await write("src/content/business.json", { brandName: "Fixture Studio" });
  const catalog = await read("src/data/catalog.json");
  const oldAsset = catalog.asset.url;
  catalog.asset.url = "./art/replacement.jpg";
  await cp(
    join(fixture, "public", oldAsset),
    join(fixture, "public", catalog.asset.url),
  );
  await rm(join(fixture, "public", oldAsset));
  // Add a cell by splitting a sheet row; only the isolated fixture changes. / 仅在隔离副本拆分图集行以添加单元格。
  const rows = catalog.asset.rows;
  const last = rows.pop();
  const middle = Math.floor((last[0] + last[1]) / 2);
  rows.push([last[0], middle], [middle, last[1]]);
  const id = String(catalog.prints.length);
  catalog.prints.push({
    ...catalog.prints[0],
    t: "Fixture Print",
    a: "Fixture Artist",
  });
  await write("src/data/catalog.json", catalog);
  const dictionary = await read(`src/content/locales/${alternate.code}.json`);
  dictionary.prints.push({
    id,
    title: "Fixture Print",
    description: "Fixture description",
  });
  await write(`src/content/locales/${alternate.code}.json`, dictionary);
  const registry = await read("src/pages/registry.json");
  registry.find((page) => page.id === "print").path = "/art/:id/";
  registry.find((page) => page.id === "shop").path = "/collection/";
  registry.push({ id: "about", path: "/about/", title: "collection" });
  await write("src/pages/registry.json", registry);
  const componentFile = join(fixture, "src/pages/components.ts");
  await writeFile(
    componentFile,
    (await readFile(componentFile, "utf8")).replace(
      "  home: GalleryPage,",
      "  about: ShopPage,\n  home: GalleryPage,",
    ),
  );
  verify();
  const home = await readFile(join(fixture, "dist/index.html"), "utf8");
  assert.ok(home.includes("Fixture Studio"));
  assert.ok(home.includes(`lang="${alternate.code}"`));
  assert.ok(!home.includes("Lanterns"));
  const detail = await readFile(
    join(fixture, `dist/art/${id}/index.html`),
    "utf8",
  );
  assert.ok(detail.includes("Fixture Print"));
  assert.ok(detail.includes("Fixture Studio"));
  assert.ok(detail.includes("replacement.jpg"));
  assert.ok(!detail.includes(oldAsset.replace(/^\.\//, "")));
  assert.match(
    detail.replaceAll("&quot;", '"'),
    /background-image:[^;]+replacement\.jpg/,
  );
  const collection = await readFile(
    join(fixture, "dist/collection/index.html"),
    "utf8",
  );
  assert.ok(collection.includes(`../art/${id}/`));
  await readFile(join(fixture, "dist/about/index.html"));
  console.log(
    "PASS: default language, dictionary removal, branding, artwork replacement, collection item, route changes and page registration.",
  );
} finally {
  await rm(fixture, { recursive: true, force: true });
}
