import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { renderPages } from "../.ssg/render.js";
const catalog = JSON.parse(await readFile("src/data/catalog.json", "utf8"));
const shell = await readFile("dist/index.html", "utf8");
const escape = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const seen = new Set();
for (const page of renderPages()) {
  if (
    page.path.startsWith("/") ||
    page.path.split("/").some((x) => x === ".." || x === ".")
  )
    throw new Error("Unsafe page path");
  if (seen.has(page.path)) throw new Error("Duplicate page path");
  seen.add(page.path);
  const prefix =
    "../".repeat(page.path.split("/").filter(Boolean).length) || "./";
  const html = shell
    .replace(
      '<html lang="en">',
      `<html lang="${page.locale}" data-locale="${page.lang}" data-site-root="${prefix}">`,
    )
    .replace(/<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace(
      "</head>",
      `<meta name="description" content="${escape(page.description)}"><link rel="preload" as="image" fetchpriority="high" href="${escape(prefix + catalog.asset.url.replace(/^\.\//, ""))}"></head>`,
    )
    .replaceAll('="./assets/', `="${prefix}assets/`)
    .replaceAll('="./fonts/', `="${prefix}fonts/`)
    .replaceAll('="./art/', `="${prefix}art/`)
    .replaceAll('="./favicon.svg', `="${prefix}favicon.svg`)
    .replace(
      '<div id="root"></div>',
      () =>
        `<div id="root">${page.html.replaceAll("__SITE_ROOT__", prefix)}</div>`,
    );
  const file = `dist/${page.path}index.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}
console.log(`Generated ${seen.size} static pages`);
