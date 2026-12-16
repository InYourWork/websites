import catalog from "../data/catalog.json";
import type { Dict } from "./types";
export function selectionLabels(selections: Record<string, string>, t: Dict) {
  const groups = [
    ["paper", catalog.opts.Paper, t.paperV],
    ["size", catalog.opts.Size, catalog.opts.Size],
    ["signature", catalog.opts.Signature, t.signatureV],
    ["frame", catalog.opts.Frame, t.frameV],
  ] as const;
  return groups
    .map(([key, values, labels]) => {
      const index = (values as readonly string[]).indexOf(selections[key]);
      return index >= 0 ? labels[index] : selections[key];
    })
    .filter(Boolean)
    .join(" · ");
}
