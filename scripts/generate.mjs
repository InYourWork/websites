import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { renderPages, renderFallbackPage } from "../.ssg/render.js";
import { outputFile, renderHtml } from "./html.mjs";
const shell = await readFile("dist/index.html", "utf8");
const pages = renderPages();
const outputs = pages.map((page) => ({
  page,
  file: outputFile("dist", page.path),
}));
if (new Set(outputs.map((item) => item.file)).size !== outputs.length)
  throw new Error("Duplicate output paths");
for (const { page, file } of outputs) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, renderHtml(shell, page));
}
// Render the root fallback directly instead of rewriting arbitrary page text.
// 直接渲染根目录错误页，不对整份 HTML 文本执行替换。
await writeFile(
  resolve("dist", "404.html"),
  renderHtml(shell, renderFallbackPage()),
);
console.log(`Generated ${pages.length} static pages + 404.html`);
