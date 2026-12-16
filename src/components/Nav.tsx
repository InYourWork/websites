import business from "../content/business.json";
import { pagePath } from "../content/routes";
import { PageLink as Link } from "./PageLink";
import React, { useState } from "react";
import { useI18n, CURRENCIES } from "../i18n";
import { LANGS } from "../data/i18n";

interface Props {
  scrolled: boolean;
  bagCount: number;
  wishCount: number;
  onNav: (t: string) => void;
  onBag: () => void;
  onLogo: () => void;
  onSearch: (q: string) => void;
  onOpenWishlist: () => void;
}

export default function Nav({
  scrolled,
  bagCount,
  wishCount,
  onNav,
  onBag,
  onLogo,
  onSearch,
  onOpenWishlist,
}: Props) {
  const { t, lang, setLang, cur, setCur } = useI18n();
  const [menu, setMenu] = useState<string | null>(null);
  const toggle = (m: string) => setMenu((x) => (x === m ? null : m));

  const link = (target: string, label: string) => (
    <Link to={target === "gallery" ? pagePath("home") : pagePath("shop")}>
      <span>{label}</span>
    </Link>
  );

  // Close the mobile menu after an action. / 操作后关闭移动端菜单。
  const mlink = (fn: () => void, label: string, badge?: number) => (
    <button
      className="mitem"
      onClick={() => {
        fn();
        setMenu(null);
      }}
    >
      <span>{label}</span>
      {badge && badge > 0 ? <em className="mbadge">{badge}</em> : null}
    </button>
  );

  return (
    <header className={"nav" + (scrolled ? " scrolled" : "")}>
      {menu && <div className="menu-backdrop" onClick={() => setMenu(null)} />}
      <div className="logo" onClick={onLogo}>
        <span>{business.brandName}</span>
      </div>
      <nav className="links">
        {link("gallery", t.nav.index)}
        {link("list", t.nav.shop)}
      </nav>
      <div className="right">
        <div className="searchwrap">
          <button
            className="search"
            aria-label={t.search}
            onClick={() => toggle("search")}
          >
            <span className="mag">{t.search}</span>
            <svg viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16" y2="16" />
            </svg>
            <kbd>⌘K</kbd>
          </button>
          {menu === "search" && (
            <div className="menu search-menu">
              <input
                autoFocus
                className="search-input"
                placeholder={t.search}
                onChange={(e) => onSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setMenu(null);
                }}
              />
            </div>
          )}
        </div>

        <div className="curwrap">
          <button
            className="cur"
            aria-label={t.currency}
            onClick={() => toggle("cur")}
          >
            {cur}
            <svg viewBox="0 0 12 12">
              <polyline
                points="2 4 6 8 10 4"
                fill="none"
                stroke="var(--ink)"
                strokeWidth="1.4"
              />
            </svg>
          </button>
          {menu === "cur" && (
            <div className="menu">
              {CURRENCIES.map((c) => (
                <button
                  key={c.code}
                  className={"mi" + (c.code === cur ? " on" : "")}
                  onClick={() => {
                    setCur(c.code);
                    setMenu(null);
                  }}
                >
                  {c.code}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="langwrap">
          <button
            className="cur lang"
            aria-label={t.language}
            onClick={() => toggle("lang")}
          >
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9" />
              <path
                d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18"
                fill="none"
              />
            </svg>
          </button>
          {menu === "lang" && (
            <div className="menu">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  className={"mi" + (l.code === lang ? " on" : "")}
                  onClick={() => {
                    setLang(l.code);
                    setMenu(null);
                  }}
                >
                  {l.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="iconswrap">
          <div className="icons">
            <button
              className="heart"
              aria-label={t.wishlist}
              onClick={onOpenWishlist}
            >
              <svg viewBox="0 0 24 24">
                <path d="M12 20s-7-4.5-9.5-9C1 8 3 5 6 5c2 0 3 1 6 4 3-3 4-4 6-4 3 0 5 3 3.5 6-2.5 4.5-9.5 9-9.5 9z" />
              </svg>
              <span className={"badge" + (wishCount > 0 ? " on" : "")}>
                {wishCount}
              </span>
            </button>
            <button aria-label={t.bag} onClick={onBag}>
              <svg viewBox="0 0 24 24">
                <path d="M6 8h12l-1 12H7L6 8z" />
                <path d="M9 8a3 3 0 0 1 6 0" />
              </svg>
              <span className={"badge" + (bagCount > 0 ? " on" : "")}>
                {bagCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      <button
        className="burger"
        aria-label={t.menu}
        onClick={() => toggle("nav")}
      >
        <svg viewBox="0 0 24 24">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>
      {menu === "nav" && (
        <div className="mobile-menu">
          {mlink(() => onNav("gallery"), t.nav.index)}
          {mlink(() => onNav("list"), t.nav.shop)}
          {mlink(() => onOpenWishlist(), t.wishlist, wishCount)}
          {mlink(() => onBag(), t.bag, bagCount)}
          <div className="mrow">
            {CURRENCIES.map((c) => (
              <button
                key={c.code}
                className={"mchip" + (c.code === cur ? " on" : "")}
                onClick={() => setCur(c.code)}
              >
                {c.code}
              </button>
            ))}
            {LANGS.map((l) => (
              <button
                key={l.code}
                className={"mchip lang" + (l.code === lang ? " on" : "")}
                onClick={() => setLang(l.code)}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
