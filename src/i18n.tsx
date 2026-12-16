import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useEffect,
} from "react";
import { DICT, CURRENCIES, formatPrice, DEFAULT_LANG } from "./data/i18n";
import type { Lang, Currency, Dict } from "./data/i18n";

import { useLocation } from "react-router-dom";
import { localePrefix, siteRoot } from "./content/routes";

import { readSaved, save } from "./content/storage";

interface I18nValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
  cur: Currency;
  setCur: (c: Currency) => void;
  fmt: (usd: number) => string;
  wish: number[];
  toggleWish: (i: number) => void;
  inWish: (i: number) => boolean;
}

const Ctx = createContext<I18nValue | null>(null);

export function I18nProvider({
  children,
  initialLang = DEFAULT_LANG,
}: {
  children: React.ReactNode;
  initialLang?: Lang;
}) {
  const lang = initialLang;
  const location = useLocation();
  const setLang = (next: Lang) => {
    window.location.assign(
      siteRoot() +
        localePrefix(next) +
        location.pathname.replace(/^\//, "") +
        location.search,
    );
  };
  const [cur, setCur] = useState<Currency>("USD");
  const [wish, setWish] = useState<number[]>([]);

  useEffect(() => {
    const saved = readSaved("wishlist");
    if (Array.isArray(saved))
      setWish(
        saved.filter(
          (x): x is number =>
            Number.isInteger(x) && x >= 0 && x < DICT[lang].prints.length,
        ),
      );
  }, []);
  const toggleWish = useCallback(
    (i: number) =>
      setWish((w) => {
        const next = w.includes(i) ? w.filter((x) => x !== i) : [...w, i];
        save("wishlist", next);
        return next;
      }),
    [],
  );
  const inWish = useCallback((i: number) => wish.includes(i), [wish]);
  const fmt = useCallback((usd: number) => formatPrice(usd, cur), [cur]);
  const t = DICT[lang];

  const value = useMemo<I18nValue>(
    () => ({ lang, setLang, t, cur, setCur, fmt, wish, toggleWish, inWish }),
    [lang, t, cur, fmt, wish, toggleWish, inWish],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n(): I18nValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useI18n must be used within I18nProvider");
  return v;
}

export { CURRENCIES };
