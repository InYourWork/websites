import { useEffect, useRef, useState, useCallback } from "react";
import { asset, site, page, locale, locales, localizedPath } from "../content";
import { pageUrl } from "../content/links";
import { startCanopy } from "../canopy";
import type { CanopyController, CanopyMode } from "../canopy";
import { createBgm, BGM_URL } from "../hero/bgm";
import type { BgmController } from "../hero/bgm";
import { LanguageMenu } from "../components/LanguageMenu";

/* Full-screen canopy with navigation, local audio and mobile controls. Reduced motion or unavailable WebGL uses the static poster.
   全屏花廊包含导航、本地音频与移动端控件；减少动效或 WebGL 不可用时使用静态海报。 */
export function CanopyHero() {
  const heroRef = useRef<HTMLElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<HTMLCanvasElement>(null);
  const controllerRef = useRef<CanopyController | null>(null);
  const bgmRef = useRef<BgmController | null>(null);
  const [mode, setMode] = useState<CanopyMode | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const soundRequest = useRef(0);
  const soundWanted = useRef(false);
  const [volume, setVolume] = useState(0.55);
  // Mobile navigation drawer / 移动端导航抽屉
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Canopy engine lifecycle / 花廊引擎生命周期
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    let timer = 0;
    const reveal = () => {
      if (!cancelled) setRevealed(true);
    };
    startCanopy({
      container: host,
      petalsCanvas: petalsRef.current,
      root: asset(""),
      onMode: (next) => {
        if (cancelled) return;
        setMode(next);
        if (next === "on") timer = window.setTimeout(reveal, 1100);
        else reveal();
      },
      onVisible: reveal,
    })
      .then((controller) => {
        if (cancelled) {
          controller.dispose();
          return;
        }
        controllerRef.current = controller;
      })
      .catch(() => {
        if (!cancelled) setMode("fallback");
        reveal();
      });
    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
      controllerRef.current?.dispose();
      controllerRef.current = null;
    };
  }, []);

  // Lock scroll while hero is mounted / 花廊挂载时锁定页面滚动
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    root.classList.add("canopy-lock");
    body.classList.add("canopy-lock");
    return () => {
      root.classList.remove("canopy-lock");
      body.classList.remove("canopy-lock");
      window.scrollTo(0, 0);
    };
  }, []);

  // BGM player lifecycle — BGM_URL is the only music integration point (src/hero/bgm.ts).
  // BGM 生命周期：BGM_URL 是音乐唯一接入点（见 src/hero/bgm.ts）。
  useEffect(() => {
    bgmRef.current = createBgm(asset(BGM_URL));
    return () => {
      soundRequest.current++;
      soundWanted.current = false;
      bgmRef.current?.dispose();
      bgmRef.current = null;
    };
  }, []);

  const toggleSound = useCallback(async () => {
    const enabled = !soundWanted.current;
    soundWanted.current = enabled;
    const request = ++soundRequest.current;
    const results = await Promise.all([
      controllerRef.current?.setSound(enabled) ?? Promise.resolve(false),
      bgmRef.current?.setPlaying(enabled) ?? Promise.resolve(false),
    ]);
    if (request !== soundRequest.current) return;
    const active = results.some(Boolean);
    soundWanted.current = active;
    setSoundOn(active);
  }, []);

  // Drawer behaviour: scroll lock, Esc to dismiss, focus return, close on wide screens.
  // 抽屉行为：锁定背景滚动、Esc 关闭、焦点归还汉堡按钮、回到宽屏自动收起。
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    root.classList.add("canopy-drawer-open");
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      burgerRef.current?.focus();
    };
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("keydown", escape);
      root.classList.remove("canopy-drawer-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 820px)");
    const onChange = () => {
      if (!mq.matches) setMenuOpen(false);
    };
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Close the drawer before navigating so the target page never inherits an open menu.
  // 跳转前收起抽屉，避免目标页继承展开状态。
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const handleVolume = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value) / 100;
    setVolume(v);
    bgmRef.current?.setVolume(v);
  }, []);

  const hover = (active: boolean) => () =>
    controllerRef.current?.setHover(active);
  const links = site.nav.filter((link) => link.page);

  return (
    <section
      ref={heroRef}
      className="canopy-hero"
      data-webgl={mode ?? "pending"}
      data-revealed={revealed ? "yes" : "no"}
      aria-labelledby="canopy-title"
    >
      {/* Breathing loader / 呼吸加载动画 */}
      <div
        className="canopy-loader"
        data-hidden={revealed ? "yes" : "no"}
        aria-hidden={revealed ? "true" : "false"}
        role="status"
      >
        <span className="canopy-loader__mark" aria-hidden="true">
          <svg viewBox="0 0 44 78">
            <circle cx="22" cy="11" r="9" />
            <circle cx="22" cy="31" r="7.5" />
            <circle cx="22" cy="49" r="5.5" />
            <circle cx="22" cy="63" r="3.6" />
            <circle cx="22" cy="73" r="2.2" />
          </svg>
        </span>
        <p className="canopy-loader__text">{site.hero.loading}</p>
      </div>
      <img
        className="canopy-poster"
        src={asset(site.hero.image)}
        alt={site.hero.imageAlt}
        width={1600}
        height={900}
      />
      <div className="canopy-canvas" ref={hostRef} aria-hidden="true" />
      <canvas className="canopy-petals" ref={petalsRef} aria-hidden="true" />
      <div className="canopy-ui">
        <header className="canopy-bar">
          <a className="canopy-logo" href={pageUrl("home")}>
            {site.hero.logo}
          </a>
          <nav className="canopy-nav" aria-label={site.ui.navigation}>
            {links.map((link) => (
              <a key={link.href} href={pageUrl(link.page!)}>
                {link.label}
              </a>
            ))}
            <LanguageMenu />
            <a
              className="canopy-pill"
              href={pageUrl("visit")}
              onPointerEnter={hover(true)}
              onPointerLeave={hover(false)}
              onFocus={hover(true)}
              onBlur={hover(false)}
            >
              {site.hero.primary}
            </a>
          </nav>
          {/* Hamburger: the only way to reach the section pages under 820px.
              汉堡按钮：820px 以下进入各页面的唯一入口。 */}
          <button
            ref={burgerRef}
            type="button"
            className="canopy-burger"
            aria-expanded={menuOpen}
            aria-controls="canopy-drawer"
            aria-label={menuOpen ? site.ui.closeMenu : site.ui.menu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="canopy-burger__bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </header>
        {/* Mobile navigation drawer / 移动端导航抽屉 */}{" "}
        <div
          className="canopy-drawer"
          id="canopy-drawer"
          ref={drawerRef}
          data-open={menuOpen ? "yes" : "no"}
        >
          <button
            type="button"
            className="canopy-drawer__scrim"
            tabIndex={menuOpen ? 0 : -1}
            aria-label={site.ui.closeMenu}
            onClick={closeMenu}
          />
          <div
            className="canopy-drawer__panel"
            role="dialog"
            aria-modal="true"
            aria-label={site.ui.navigation}
          >
            <div className="canopy-drawer__head">
              <span className="canopy-drawer__title">{site.ui.navigation}</span>
              <button
                type="button"
                className="canopy-drawer__close"
                tabIndex={menuOpen ? 0 : -1}
                aria-label={site.ui.closeMenu}
                onClick={() => {
                  closeMenu();
                  burgerRef.current?.focus();
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <nav className="canopy-drawer__nav" aria-label={site.ui.navigation}>
              {links.map((link) => (
                <a
                  key={link.href}
                  href={pageUrl(link.page!)}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={link.page === page ? "page" : undefined}
                  onClick={closeMenu}
                  onPointerEnter={hover(true)}
                  onPointerLeave={hover(false)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div
              className="canopy-drawer__langs"
              role="group"
              aria-label={site.ui.language}
            >
              {locales.map((item) => (
                <a
                  key={item.code}
                  href={localizedPath(item.code)}
                  tabIndex={menuOpen ? 0 : -1}
                  lang={item.code}
                  hrefLang={item.code}
                  aria-current={locale === item.code ? "true" : undefined}
                  aria-label={`${site.ui.language}: ${item.label}`}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="canopy-drawer__foot">
              <button
                type="button"
                className="canopy-drawer__sound"
                tabIndex={menuOpen ? 0 : -1}
                aria-pressed={soundOn}
                aria-label={site.hero.soundLabel}
                onClick={toggleSound}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 9.5v5h3.5L12 18V6L7.5 9.5Z" />
                  <path
                    className="w"
                    d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"
                  />
                </svg>
                <span>{site.hero.envSound}</span>
              </button>
              <span className="canopy-drawer__pending">
                {site.hero.bgmLabel}
              </span>
            </div>
            <a
              className="canopy-pill canopy-drawer__cta"
              href={pageUrl("visit")}
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
              onPointerEnter={hover(true)}
              onPointerLeave={hover(false)}
            >
              {site.hero.primary}
            </a>
          </div>
        </div>
        <div className="canopy-copy">
          <h1 id="canopy-title" className="canopy-display">
            {site.hero.display}
          </h1>
          <p className="canopy-cap">
            {site.hero.cap.map((line, index) => (
              <span key={line}>
                {index > 0 && <br />}
                {line}
              </span>
            ))}
          </p>
          <a
            className="canopy-go"
            href={pageUrl("visit")}
            aria-label={site.hero.visitLabel}
            onPointerEnter={hover(true)}
            onPointerLeave={hover(false)}
            onFocus={hover(true)}
            onBlur={hover(false)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12h16M14 6l6 6-6 6" />
            </svg>
          </a>
        </div>
        <div className="canopy-corner">
          <span className="canopy-hint">{site.hero.scrollHint}</span>
          <i aria-hidden="true" />
          {/* Sound toggle button / 声音开关：无成品音乐时只推很轻的环境风 */}
          <button
            type="button"
            className="canopy-sound"
            aria-pressed={soundOn}
            aria-label={site.hero.soundLabel}
            title={site.hero.bgmLabel}
            onClick={toggleSound}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9.5v5h3.5L12 18V6L7.5 9.5Z" />
              <path
                className="w"
                d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"
              />
              <path className="x" d="m16 10 4 4m0-4-4 4" />
            </svg>
          </button>
          {/* Volume slider / 音量滑块 */}
          <label className="canopy-volume" aria-label={site.hero.volumeLabel}>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(volume * 100)}
              onChange={handleVolume}
            />
          </label>
        </div>
      </div>
    </section>
  );
}
