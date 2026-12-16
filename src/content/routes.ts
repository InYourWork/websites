import config from "./config.json";
import registry from "../pages/registry.json";
import type { Lang } from "./types";
export function localePrefix(lang: Lang) {
  const item = config.locales.find((x) => x.code === lang);
  if (!item) throw new Error("Unsupported locale");
  return lang === config.defaultLocale ? "" : item.prefix + "/";
}
export function pagePath(page: string, id?: string) {
  const entry = registry.find((x) => x.id === page);
  if (!entry) throw new Error("Unknown page");
  if (entry.path.includes(":id") && (!id || !/^[a-z0-9-]+$/.test(id)))
    throw new Error("Invalid content id");
  return entry.path.replace(":id", id ?? "");
}
const initialRoot =
  typeof document === "undefined"
    ? "/"
    : new URL(
        document.documentElement.dataset.siteRoot ?? "./",
        document.baseURI,
      ).pathname;
export function siteRoot() {
  return initialRoot;
}
