import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { site, asset } from "../content";
import { PageHero } from "../components/PageHero";
import { About } from "../sections/About";

/* A small self-contained falling-petal canvas bounded to its parent section, so the
   story page reuses the home page's petal idea without a full-viewport layer.
   限定在所在区块内的轻量飘落花瓣画布，复用首页花瓣的思路但不铺满整屏。 */
function startPetals(canvas: HTMLCanvasElement): () => void {
  const host = canvas.parentElement;
  const ctx = canvas.getContext("2d");
  if (!host || !ctx) return () => {};
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const colors = [
    ["#b7a6d6", "#e7d9f4"],
    ["#c99ab0", "#efd6e6"],
    ["#d9cdec", "#f4eefb"],
  ];
  let w = 0;
  let h = 0;
  type Petal = {
    x: number;
    y: number;
    r: number;
    vy: number;
    vx: number;
    sway: number;
    swayAmp: number;
    rot: number;
    vr: number;
    c: string[];
  };
  let petals: Petal[] = [];
  const spawn = (init: boolean): Petal => ({
    x: Math.random() * w,
    y: init ? Math.random() * h : -20 - Math.random() * h * 0.5,
    r: 4 + Math.random() * 7,
    vy: 18 + Math.random() * 26,
    vx: (Math.random() - 0.5) * 10,
    sway: Math.random() * Math.PI * 2,
    swayAmp: 8 + Math.random() * 16,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 1.6,
    c: colors[Math.floor(Math.random() * colors.length)],
  });
  const resize = () => {
    w = host.clientWidth;
    h = host.clientHeight;
    canvas.width = Math.max(1, w * dpr);
    canvas.height = Math.max(1, h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  petals = Array.from({ length: 16 }, () => spawn(true));
  let raf = 0;
  let last = performance.now();
  const frame = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, w, h);
    for (const p of petals) {
      p.sway += dt;
      p.y += p.vy * dt;
      p.x += Math.sin(p.sway) * p.swayAmp * dt + p.vx * dt;
      p.rot += p.vr * dt;
      if (p.y - p.r > h) {
        Object.assign(p, spawn(false));
        continue;
      }
      ctx.save();
      ctx.globalAlpha = 0.8;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      const g = ctx.createLinearGradient(0, -p.r, 0, p.r);
      g.addColorStop(0, p.c[1]);
      g.addColorStop(1, p.c[0]);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r * 0.6, p.r, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  window.addEventListener("resize", resize);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
  };
}

export function StoryPage() {
  const vineRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const petalsRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const vine = vineRef.current;
    const path = pathRef.current;
    const svg = path ? path.ownerSVGElement : null;
    let len = 0;
    if (path) {
      // The SVG is stretched to the list height with preserveAspectRatio="none", so the
      // on-screen path is far longer than getTotalLength() (viewBox units ~1000). With
      // non-scaling-stroke the dash is measured in screen pixels, so a viewBox-length
      // dasharray can never reveal the tail — the vine stopped before the 2025 node.
      // Size the dash from the rendered height instead so it always reaches the bottom.
      // SVG 以 preserveAspectRatio="none" 纵向拉伸到列表高度，屏幕路径远长于 getTotalLength()
      // （viewBox 单位约 1000）；叠加 non-scaling-stroke 后虚线按屏幕像素计，按 viewBox 长度
      // 设虚线永远画不满尾巴（藤蔓停在 2025 之前）。改用渲染高度来定虚线长度，确保长到底部。
      const svgH = svg ? svg.getBoundingClientRect().height : 0;
      len = Math.max(path.getTotalLength(), svgH * 1.3, 1);
      path.style.strokeDasharray = String(len);
    }
    const drawVine = () => {
      if (!vine || !path) return;
      if (reduced) {
        path.style.strokeDashoffset = "0";
        vine.classList.add("is-drawn");
        return;
      }
      const r = vine.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.2;
      let p = (start - r.top) / (start - end);
      // Once the whole vine has scrolled into view, finish drawing it so the final node
      // (2025) is always reached even with limited scroll room below.
      // 整段藤蔓进入视口后即画满，确保最后一节（2025）一定被连上。
      if (r.bottom <= vh) p = 1;
      p = Math.max(0, Math.min(1, p));
      path.style.strokeDashoffset = String(len * (1 - p));
      if (p > 0.12) vine.classList.add("is-drawn");
    };
    drawVine();
    window.addEventListener("scroll", drawVine, { passive: true });
    window.addEventListener("resize", drawVine);

    let io: IntersectionObserver | null = null;
    const nodes = vine ? Array.from(vine.querySelectorAll(".story-node")) : [];
    if (!reduced && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries)
            if (entry.isIntersecting) {
              entry.target.classList.add("is-bloom");
              io?.unobserve(entry.target);
            }
        },
        { threshold: 0.4 },
      );
      nodes.forEach((n) => io?.observe(n));
    } else {
      nodes.forEach((n) => n.classList.add("is-bloom"));
    }

    const canvas = petalsRef.current;
    const stopPetals = canvas && !reduced ? startPetals(canvas) : () => {};

    return () => {
      window.removeEventListener("scroll", drawVine);
      window.removeEventListener("resize", drawVine);
      io?.disconnect();
      stopPetals();
    };
  }, []);

  const delay = (i: number) =>
    ({ "--reveal-delay": `${i * 90}ms` }) as CSSProperties;

  return (
    <>
      <PageHero
        tall
        eyebrow={site.story.eyebrow}
        title={site.story.pageTitle}
        lead={site.story.lead}
        image={site.story.hero.image}
        imageAlt={site.story.hero.imageAlt}
      />
      <div className="page-flow">
        {/* Illustrated zigzag narrative / 图文交错之字形叙事 */}
        <section
          className="container story-acts"
          aria-label={site.story.pageTitle}
        >
          {site.story.acts.map((act, i) => (
            <article
              className="story-act"
              key={act.title}
              data-reveal=""
              style={delay(i)}
            >
              <div className="story-act__media sb-media">
                <img src={asset(act.image)} alt={act.imageAlt} loading="lazy" />
              </div>
              <div className="story-act__text">
                <p className="story-act__index">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3>{act.title}</h3>
                <p>{act.body}</p>
              </div>
            </article>
          ))}
        </section>

        {/* Growing vine timeline / 会自己长出来的竖向藤蔓时间线 */}
        <section
          className="container section tint-band"
          style={{ borderRadius: "var(--radius-xl)" }}
        >
          <h2 className="story-subheading" data-reveal="">
            {site.ui.storyTimeline}
          </h2>
          <div className="story-vine" ref={vineRef}>
            <svg
              className="story-vine__svg"
              viewBox="0 0 40 1000"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                ref={pathRef}
                className="story-vine__path"
                vectorEffect="non-scaling-stroke"
                d="M20 0 C 42 140, -2 300, 20 460 S 44 760, 20 1000"
              />
            </svg>
            <ol className="story-vine__list">
              {site.story.timeline.map((entry, i) => (
                <li
                  className="story-node"
                  key={entry.year}
                  data-reveal=""
                  style={delay(i)}
                >
                  <span className="story-node__dot">
                    <img
                      src={asset(entry.image)}
                      alt={entry.imageAlt}
                      loading="lazy"
                    />
                  </span>
                  <p className="story-node__year">{entry.year}</p>
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Quote over a blurred corridor with drifting petals / 虚化花廊上的金句与飘落花瓣 */}
        <section className="container">
          <div className="story-quote-visual" data-reveal="">
            <img
              className="story-quote-visual__bg"
              src={asset(site.story.quoteBg.image)}
              alt=""
              aria-hidden="true"
            />
            <canvas
              className="story-quote-visual__petals"
              ref={petalsRef}
              aria-hidden="true"
            />
            <blockquote
              className="story-quote-visual__text"
              style={{ margin: 0 }}
            >
              {site.story.quote}
            </blockquote>
            <p className="story-quote-visual__sign">{site.story.signature}</p>
          </div>
        </section>

        <About />
      </div>
    </>
  );
}
