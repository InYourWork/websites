import { useEffect, useRef, useState } from "react";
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
  const burgerRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setSolid(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  // Drawer: scroll lock + body class, Escape to dismiss.
  // 抽屉：锁定背景滚动、Esc 关闭。
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const body = document.body;
    root.classList.add("mobile-drawer-open");
    body.classList.add("mobile-drawer-open");
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      burgerRef.current?.focus();
    };
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("keydown", escape);
      root.classList.remove("mobile-drawer-open");
      body.classList.remove("mobile-drawer-open");
    };
  }, [open]);

  // Auto-close when viewport grows past the mobile breakpoint.
  // 视口宽于断点时自动收起。
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 820px)");
    const onChange = () => {
      if (!mq.matches) setOpen(false);
    };
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const className = [
    "header",
    overlay ? "header--overlay" : "",
    overlay && solid ? "is-solid" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const closeAndNavigate = () => setOpen(false);

  // Close on background tap (clicking the padding area of the drawer, not a link).
  // 点击抽屉空白区域关闭。
  const handleNavClick = (e: React.MouseEvent<HTMLElement>) => {
    if (e.target === navRef.current) {
      setOpen(false);
      burgerRef.current?.focus();
    }
  };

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
            <small>{site.brand.subtitle}</small>
          </span>
        </a>
        <LanguageMenu />
        <button
          ref={burgerRef}
          id="nav-toggle"
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? site.ui.closeMenu : site.ui.menu}
          onClick={() => setOpen((v) => !v)}
        >
          {/* Inline SVG hamburger/close icon — zero external resources.
              内联 SVG 汉堡/关闭图标——无外部依赖。 */}
          <svg
            className="nav-toggle-icon"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <>
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </>
            )}
          </svg>
        </button>
        <nav
          ref={navRef}
          id="main-nav"
          className={open ? "navigation is-open" : "navigation"}
          role={open ? "dialog" : undefined}
          aria-modal={open ? "true" : undefined}
          aria-label={site.ui.navigation}
          onClick={open ? handleNavClick : undefined}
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
              onClick={closeAndNavigate}
              tabIndex={open ? 0 : undefined}
            >
              {link.label}
            </a>
          ))}
          <a
            href={pageUrl("contact")}
            className="nav-contact"
            onClick={closeAndNavigate}
            tabIndex={open ? 0 : undefined}
          >
            {site.hero.primary}
            <Arrow diagonal />
          </a>
        </nav>
      </div>
    </header>
  );
}
