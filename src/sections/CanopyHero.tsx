import { useEffect, useRef, useState, useCallback } from "react";
import {
  asset,
  site,
  page,
  locale,
  locales,
  localizedPath,
} from "../content";
import { pageUrl } from "../content/links";
import { startCanopy } from "../canopy";
import type { CanopyController, CanopyMode } from "../canopy";
import { createBgm, BGM_URL } from "../hero/bgm";
import type { BgmController } from "../hero/bgm";
import { LanguageMenu } from "../components/LanguageMenu";

/* The home page, built to the reference composition: a full-screen WebGL wisteria canopy
   with its own floating wordmark, inline navigation and pill call to action, one huge
   condensed headline, two short lines beneath it, a circular arrow action, and a scroll
   hint with the ambient-sound toggle in the lower corner. Nothing else sits on this page —
   no contact block, no footer.
   首页按参考稿构成：全屏 WebGL 紫藤花廊，自带悬浮字标、横排导航与胶囊按钮，
   一行超大压缩体标题、下方两行短句、圆形箭头按钮，右下角为滚动提示与环境音开关。
   本页不含「联系预订」区块，也不含页脚。
   Reduced motion and a missing WebGL context both keep the painted poster, so the copy
   always has a backdrop and nothing animates against the visitor's preference.
   减少动效与缺少 WebGL 时使用静态海报，文案始终有底，且不会违背用户偏好而动画。

   v35 additions:
   - BGM loop (WebAudio + local mp3) layered with ambient synthesis.
   - Volume slider next to sound button.
   - Autoplay-safe: BGM only starts after first user gesture via the sound button.
   新增：BGM 循环（WebAudio + 本地 mp3）与环境音叠加；自定义光标与花瓣粒子拖尾、
   CTA 磁吸、点击涟漪（仅花廊 hero 区域）；音量滑块。遵循自动播放策略：首次手势后起播。

   v36 fixes / v36 修正：
   - The magnetic CTA pull is gone; buttons use plain CSS hover only.
     已移除 CTA 磁吸，按钮只保留普通 hover 反馈。
   - Full mobile navigation: below 820px the inline links collapse into a hamburger that
     opens a drawer with every nav entry, the primary call to action, the language switcher
     and the sound control. Background scroll is locked, and Esc / scrim / close dismiss it.
     完整移动端导航：小于 820px 时横排链接收敛为汉堡按钮，展开抽屉后包含全部导航项、
     主行动按钮、语言切换与声音开关；背景滚动锁定，Esc / 遮罩 / 关闭按钮均可收起。
   - Music layer: the user's finished MP3 is wired through src/hero/bgm.ts (media/bgm.mp3),
     layered over the very light wind ambience bed. The sound button plays / pauses it and the
     corner slider sets its volume — no scattered synthesised chimes remain.
     音乐层：用户成品 MP3 经 src/hero/bgm.ts（media/bgm.mp3）接入，叠在很轻的风声底床之上。
     声音按钮起停、角落滑块调音量——不再有零散合成铃音。 */
export function CanopyHero() {
  const heroRef = useRef<HTMLElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<HTMLCanvasElement>(null);
  const controllerRef = useRef<CanopyController | null>(null);
  const bgmRef = useRef<BgmController | null>(null);
  const [mode, setMode] = useState<CanopyMode | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [volume, setVolume] = useState(0.55);
  // Mobile navigation drawer / 移动端导航抽屉
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Canopy engine lifecycle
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
        reveal();
      });
    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
      controllerRef.current?.dispose();
      controllerRef.current = null;
    };
  }, []);

  // Lock scroll while hero is mounted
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
    bgmRef.current = createBgm(BGM_URL);
    return () => {
      bgmRef.current?.dispose();
      bgmRef.current = null;
    };
  }, []);

  // Unlock BGM on first user gesture (autoplay policy)
  useEffect(() => {
    const unlock = () => {
      bgmRef.current?.unlock();
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("keydown", unlock);
      document.removeEventListener("wheel", unlock);
    };
    document.addEventListener("pointerdown", unlock);
    document.addEventListener("keydown", unlock);
    document.addEventListener("wheel", unlock);
    return () => {
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("keydown", unlock);
      document.removeEventListener("wheel", unlock);
    };
  }, []);

  const toggleSound = useCallback(() => {
    // Two sound layers: the finished BGM track (src/media/bgm.mp3) plus a very light wind
    // ambience bed. BGM only decodes when the deployed file is present and non-empty.
    // 双层声音：成品背景音乐（src/media/bgm.mp3）+ 很轻的风声底床；BGM 仅在文件存在且非空时解码播放。
    const ambientOn = controllerRef.current?.toggleSound() ?? false;
    const bgmPlaying = bgmRef.current?.toggle() ?? false;
    setSoundOn(ambientOn || bgmPlaying);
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

  const hover = (active: boolean) => () => controllerRef.current?.setHover(active);
  const links = site.nav.filter((link) => link.page);

  return (
    <section
      ref={heroRef}
      className="canopy-hero"
      data-webgl={mode ?? "pending"}
      data-revealed={revealed ? "yes" : "no"}
      aria-labelledby="canopy-title"
    >
      {/* Breathing loader */}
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
              <a key={link.href} href={pageUrl(link.page!)} onClick={() => undefined}>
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
        {/* Mobile navigation drawer / 移动端导航抽屉 */}        <div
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
              <span className="canopy-drawer__pending">{site.hero.bgmLabel}</span>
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
              <path className="w" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
              <path className="x" d="m16 10 4 4m0-4-4 4" />
            </svg>
          </button>
          {/* Volume slider */}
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
