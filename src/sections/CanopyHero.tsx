import { useEffect, useRef, useState } from "react";
import { asset, site } from "../content";
import { pageUrl } from "../content/links";
import { AMBIENT_ASSET, startCanopy } from "../canopy";
import type { CanopyController, CanopyMode } from "../canopy";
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
   减少动效与缺少 WebGL 时使用静态海报，文案始终有底，且不会违背用户偏好而动画。 */
export function CanopyHero() {
  const hostRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<HTMLCanvasElement>(null);
  const controllerRef = useRef<CanopyController | null>(null);
  const [mode, setMode] = useState<CanopyMode | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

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
        // The canopy fades itself in as the camera lifts; the copy follows a beat later,
        // and never waits longer than the reference's own 1.6s reveal.
        // 相机抬升时花廊自行淡入，文案随后浮现，且不会迟于参考稿 1.6 秒的揭示。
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

  // The canopy is the whole page, so the document itself never scrolls: the fly-through is
  // driven by wheel, touch and arrow keys, exactly like the reference.
  // 首屏即整页，文档本身不滚动；穿越由滚轮、触控与方向键驱动，与参考稿一致。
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

  const hover = (active: boolean) => () =>
    controllerRef.current?.setHover(active);
  // Every navigation entry stays reachable from the canopy bar, so the home page keeps the
  // same site map as the inner pages while looking like the reference.
  // 悬浮导航保留完整站点入口，首页与内页一致，同时沿用参考稿的构成。
  const links = site.nav.filter((link) => link.page);

  return (
    <section
      className="canopy-hero"
      data-webgl={mode ?? "pending"}
      data-revealed={revealed ? "yes" : "no"}
      aria-labelledby="canopy-title"
    >
      {/* Breathing loader: covers the raw WebGL warm-up frames (big blurred raceme
        discs before the camera has lifted) with a calm pulsing wisteria mark, then
        fades out once the canopy is ready.
        呼吸加载层：用一颗柔和脉动的紫藤标记盖住花廊预热时的粗糙帧（相机未抬升前
        的放大花穗圆片），花廊就绪后淡出。 */}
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
              <a
                key={link.href}
                href={pageUrl(link.page!)}
                onClick={() => undefined}
              >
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
        </header>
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
          <button
            type="button"
            className="canopy-sound"
            aria-pressed={soundOn}
            aria-label={site.hero.soundLabel}
            onClick={() =>
              setSoundOn(controllerRef.current?.toggleSound() ?? false)
            }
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
          {/* The ambience is a plain local file as well, so the same loop can be saved
              straight from the corner without opening developer tools.
              环境音同时是一个普通本地文件，可直接从右下角下载保存，无需打开开发者工具。 */}
          <a
            className="canopy-download"
            href={asset(AMBIENT_ASSET)}
            download="wisteria-canopy-ambient.mp3"
            aria-label={site.hero.downloadLabel}
            title={site.hero.downloadLabel}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v11m0 0-4-4m4 4 4-4" />
              <path d="M5 19h14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
