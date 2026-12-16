import { defineConfig } from "vite";

// base "./" so asset URLs resolve under both version and site paths. / 相对路径以支持子路径部署。
export default defineConfig({
  base: "./",
  css: { postcss: { plugins: [] } },
  build: { outDir: "dist", sourcemap: false, assetsInlineLimit: 0 },
});
