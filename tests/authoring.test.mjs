import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import config from "../src/content/config.json" with { type: "json" };
import registry from "../src/pages/registry.json" with { type: "json" };
import { validateConfig, routePath } from "../src/content/routes.js";
import { expandPages } from "../src/pages/definitions.js";
import { outputFile, renderHtml } from "../scripts/html.mjs";
const content = JSON.parse(
  await readFile(
    new URL(
      `../src/content/locales/${config.defaultLocale}.json`,
      import.meta.url,
    ),
    "utf8",
  ),
);

test("metadata preserves replacement tokens and escapes HTML", () => {
  const text = 'Plans $& $` $\' $$ <offer> "quoted"';
  const html = renderHtml(
    '<html><title></title><meta name="description" content="" /><div id="root"></div>',
    {
      locale: "en-US",
      page: "home",
      id: "",
      title: text,
      description: text,
      root: "./",
      html: "<h1>Safe</h1>",
    },
  );
  assert.ok(
    html.includes("Plans $&amp; $` $' $$ &lt;offer&gt; &quot;quoted&quot;"),
  );
  assert.equal((html.match(/<title>/g) ?? []).length, 1);
  assert.ok(html.includes("<h1>Safe</h1>"));
});
test("invalid language config and unsafe output paths fail before writes", () => {
  for (const prefix of [
    "",
    "..",
    "../escape",
    "/absolute",
    "a/b",
    "a%2fb",
    "a\\b",
  ]) {
    assert.throws(() =>
      validateConfig({
        ...config,
        locales: [{ code: config.defaultLocale, prefix }],
      }),
    );
  }
  assert.throws(() => validateConfig({ ...config, defaultLocale: "missing" }));
  assert.throws(() =>
    validateConfig({
      ...config,
      locales: [config.locales[0], config.locales[0]],
    }),
  );
  for (const path of [
    "../escape/",
    "/absolute/",
    "a/../../escape/",
    "a\\b/",
    "a%2fb/",
  ])
    assert.throws(() => outputFile("/tmp/site-output", path));
  assert.ok(
    outputFile("/tmp/site-output", "projects/example/").endsWith(
      "/site-output/projects/example/index.html",
    ),
  );
});
test("single language, record additions and new pages derive from configuration", () => {
  const single = {
    defaultLocale: config.defaultLocale,
    locales: config.locales.filter(
      (item) => item.code === config.defaultLocale,
    ),
  };
  validateConfig(single);
  assert.equal(routePath(single, single.defaultLocale), "");
  const modified = structuredClone(content);
  modified.services.items.push({
    ...modified.services.items[0],
    id: "new-service",
    title: "New service",
  });
  modified.cases.items.push({
    ...modified.cases.items[0],
    id: "new-case",
    name: "New case",
  });
  modified.nav.reverse();
  const definitions = [
    ...registry,
    {
      id: "about",
      path: "about/",
      component: "AboutPage",
      title: "contact.title",
      description: "contact.description",
    },
  ];
  const pages = expandPages(modified, definitions);
  assert.ok(pages.some((page) => page.id === "new-service"));
  assert.ok(pages.some((page) => page.id === "new-case"));
  assert.ok(pages.some((page) => page.page === "about"));
  assert.equal(
    pages.find((page) => page.page === "services").title,
    `${content.services.pageTitle} | ${content.meta.title}`,
  );
  assert.equal(
    pages.find((page) => page.page === "contact").description,
    content.contact.description,
  );
  assert.equal(
    routePath(single, single.defaultLocale, "about", "", definitions),
    "about/",
  );
  assert.equal(
    routePath(single, single.defaultLocale, "case", "new-case", definitions),
    "case-studies/new-case/",
  );
});

test("template identity and advertised routes match the source project", async () => {
  const manifest = JSON.parse(
    await readFile(new URL("../template.json", import.meta.url), "utf8"),
  );
  const pkg = JSON.parse(
    await readFile(new URL("../package.json", import.meta.url), "utf8"),
  );
  assert.equal(manifest.branch, `templates/${manifest.id}`);
  assert.equal(pkg.name, `@website-template/${manifest.id}`);
  assert.deepEqual(
    manifest.pages,
    Object.fromEntries(registry.map((entry) => [entry.id, `/${entry.path}`])),
  );
});

test("description metadata survives formatted and reordered HTML attributes", () => {
  for (const tag of [
    '<meta\n name="description"\n content="old"\n />',
    "<meta content='old' name='description'>",
    '<meta name="description" content="old"/>',
  ]) {
    const html = renderHtml(
      `<html><title></title>${tag}<div id="root"></div>`,
      {
        locale: "zh-CN",
        page: "home",
        id: "",
        title: "Title",
        description: 'Localized & "specific" <description>',
        root: "./",
        html: "<h1>Title</h1>",
      },
    );
    assert.ok(
      html.includes(
        'content="Localized &amp; &quot;specific&quot; &lt;description&gt;"',
      ),
    );
    assert.ok(!html.includes('content="old"'));
  }
});
