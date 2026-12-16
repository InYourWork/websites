import config from "../content/config.json";
import type { Dict, Lang } from "../content/types";
export type { Dict, Lang } from "../content/types";
const modules = import.meta.glob<{ default: Dict }>(
  "../content/locales/*.json",
  { eager: true },
);
export const DICT: Record<string, Dict> = Object.fromEntries(
  Object.entries(modules).map(([path, module]) => [
    path
      .split("/")
      .pop()!
      .replace(/\.json$/, ""),
    module.default,
  ]),
);
export const LANGS = config.locales;
export const DEFAULT_LANG: Lang = config.defaultLocale;
if (!LANGS.length || !LANGS.some((entry) => entry.code === DEFAULT_LANG))
  throw new Error("Invalid default locale");
const codes = new Set<string>();
const prefixes = new Set<string>();
for (const entry of LANGS) {
  if (
    !DICT[entry.code] ||
    codes.has(entry.code) ||
    !/^[a-zA-Z]{2,3}-[a-zA-Z0-9]{2,8}$/.test(entry.code)
  )
    throw new Error("Invalid locale");
  if (!/^[a-z0-9-]+$/.test(entry.prefix) || prefixes.has(entry.prefix))
    throw new Error("Invalid locale prefix");
  codes.add(entry.code);
  prefixes.add(entry.prefix);
}
export type Currency = "USD" | "EUR" | "KRW";
// Illustrative rates, never used to settle payments. / 示例汇率，不用于实际支付结算。
export const CURRENCIES: { code: Currency; symbol: string; rate: number }[] = [
  { code: "USD", symbol: "$", rate: 1 },
  { code: "EUR", symbol: "€", rate: 0.92 },
  { code: "KRW", symbol: "₩", rate: 1350 },
];
export function formatPrice(usd: number, cur: Currency): string {
  const c = CURRENCIES.find((x) => x.code === cur)!;
  const value = usd * c.rate;
  return `${c.symbol} ${cur === "KRW" ? Math.round(value).toLocaleString("en-US") : value.toFixed(2)}`;
}
