import { defineConfig, type Plugin } from "vite";
import config from "./src/content/config.json";
import { routePath } from "./src/content/routes.js";

// Preview-only redirect; production hosts configure their own error routing.
// 仅用于本地预览的跳转；生产托管环境单独配置错误页路由。
function previewNotFound(): Plugin {
  return {
    name: "preview-not-found",
    configurePreviewServer(server) {
      return () => {
        server.middlewares.use((req, res, next) => {
          if (req.method !== "GET" || res.headersSent) return next();
          const path = new URL(req.url ?? "/", "http://localhost").pathname;
          if (/\.[a-z0-9]+$/i.test(path)) return next();
          const language =
            config.locales.find(
              (entry) =>
                entry.code !== config.defaultLocale &&
                (path === `/${entry.prefix}` ||
                  path.startsWith(`/${entry.prefix}/`)),
            )?.code ?? config.defaultLocale;
          const target = `/${routePath(config, language, "notfound")}`;
          if (path === target) return next();
          res.statusCode = 302;
          res.setHeader("Location", target);
          res.end();
        });
      };
    },
  };
}
export default defineConfig({
  appType: "mpa",
  base: "./",
  css: { postcss: { plugins: [] } },
  build: { outDir: "dist", sourcemap: false },
  plugins: [previewNotFound()],
});
