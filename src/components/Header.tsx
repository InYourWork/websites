import { useEffect, useState } from "react";
import { page, site } from "../content";
import { LanguageMenu } from "./LanguageMenu";
import { pageUrl, homeLink } from "../content/links";
import { Arrow } from "./Arrow";

export function Header() {
  const [open, setOpen] = useState(false);
  // The home page opens with the full-screen canopy, so the bar floats above it and only
  // turns solid once the page has been scrolled.
  // 首页首屏为全屏花廊，导航条悬浮其上，滚动后才转为实底。
  const overlay = page === "home";
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setSolid(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("nav-toggle")?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  const className = [
    "header",
    overlay ? "header--overlay" : "",
    overlay && solid ? "is-solid" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <header className={className}>
      <div className="container header-inner">
        <a
          href={pageUrl()}
          className="brand"
          aria-label={`${site.brand.name} · ${site.ui.backTop}`}
        >
          <span className="brand-mark" aria-hidden="true">
            {site.brand.mark}
          </span>
          <span>
            {site.brand.name}
            <small>{site.brand.english}</small>
          </span>
        </a>
        <LanguageMenu />
        <button
          id="nav-toggle"
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? site.ui.closeMenu : site.ui.menu}
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
        <nav
          id="main-nav"
          className={open ? "navigation is-open" : "navigation"}
          aria-label={site.ui.navigation}
        >
          {site.nav.map((link) => (
            <a
              key={link.href}
              href={
                link.page
                  ? pageUrl(link.page)
                  : link.href === "#work"
                    ? pageUrl("projects")
                    : homeLink(link.href)
              }
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={pageUrl("contact")}
            className="nav-contact"
            onClick={() => setOpen(false)}
          >
            {site.hero.primary}
            <Arrow diagonal />
          </a>
        </nav>
      </div>
    </header>
  );
}
