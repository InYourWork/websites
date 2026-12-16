import { siteRoot } from "./routes";
export function readSaved(key: string): unknown {
  try {
    return JSON.parse(
      localStorage.getItem(`lanterns:${siteRoot()}:${key}`) ?? "null",
    );
  } catch {
    return null;
  }
}
export function save(key: string, value: unknown) {
  try {
    localStorage.setItem(
      `lanterns:${siteRoot()}:${key}`,
      JSON.stringify(value),
    );
  } catch {
    /* Memory-only fallback. / 回退内存。 */
  }
}
