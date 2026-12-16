import { createServer } from "vite";
export async function load(entry) {
  const server = await createServer({
    server: { middlewareMode: true, watch: null, hmr: false, ws: false },
    appType: "custom",
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    return await server.ssrLoadModule(entry);
  } finally {
    await server.close();
  }
}
