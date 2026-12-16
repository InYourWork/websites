import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { renderPages } from "../.ssg/render.js";
const root = resolve("dist");
test("every configured page has rendered content, localized metadata and valid local links", async () => {
  for (const page of renderPages()) {
    const file = resolve(root, page.path, "index.html");
    const html = await readFile(file, "utf8");
    assert.ok(html.includes(`lang="${page.locale}"`), file);
    assert.ok(
      html.includes(
        page.description
          .replaceAll("&", "&amp;")
          .replaceAll('"', "&quot;")
          .replaceAll("<", "&lt;"),
      ),
      file,
    );
    assert.match(html, /<h1[ >]/);
    assert.ok(!html.includes("__SITE_ROOT__"));
    const references = [
      ...Array.from(html.matchAll(/(?:href|src)="([^"]+)"/g), (m) => m[1]),
      ...Array.from(
        html.replaceAll("&quot;", '"').matchAll(/url\(["']?([^"')]+)["']?\)/g),
        (m) => m[1],
      ),
    ];
    for (const reference of references) {
      const url = new URL(
        reference.replaceAll("&amp;", "&"),
        pathToFileURL(file),
      );
      if (url.protocol !== "file:") continue;
      const target = fileURLToPath(url);
      assert.ok(target.startsWith(root + "/"), `${file}: ${reference}`);
      const info = await stat(target);
      if (info.isDirectory()) await stat(resolve(target, "index.html"));
    }
  }
});
