import { useEffect } from "react";
import { site, page } from "./content";
import { Header } from "./components/Header";
import { Contact } from "./sections/Contact";
import registry from "./pages/registry.json";
import { components } from "./pages/components";

/* Site-wide scroll choreography: reveal-on-enter for [data-reveal] blocks and a gentle
   parallax on [data-parallax] hero images. Both are skipped under prefers-reduced-motion,
   and content stays visible if JavaScript never runs (the hidden state is gated behind a
   class added here).
   全站滚动编排：[data-reveal] 区块淡入上浮、[data-parallax] 首屏图轻微视差。减少动效时
   两者都跳过；且隐藏态由这里添加的 class 控制，脚本不运行时内容始终可见。 */
function useScrollFx() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;
    document.documentElement.classList.add("reveal-ready");

    const reveals = Array.from(
      document.querySelectorAll("[data-reveal]"),
    ) as HTMLElement[];
    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries)
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io?.unobserve(entry.target);
            }
        },
        { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
      );
      reveals.forEach((el) => io?.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }

    const parallax = Array.from(
      document.querySelectorAll("[data-parallax]"),
    ) as HTMLElement[];
    let raf = 0;
    const apply = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of parallax) {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const progress = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.setProperty("--parallax", `${(-progress * 42).toFixed(2)}px`);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io?.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);
}

export function App() {
  useScrollFx();
  const definition = registry.find((item) => item.id === page);
  const Page = definition && components[definition.component];
  if (!Page) throw new Error(`Missing page component: ${page}`);
  // The home page is the canopy alone: it carries its own floating wordmark, navigation
  // and call to action, and it shows no contact block and no footer.
  // 首页只有花廊：自带悬浮字标、导航与行动按钮，不含「联系预订」区块，也不含页脚。
  const bare = page === "home";
  return (
    <div id="top">
      <a className="skip-link" href="#main">
        {site.ui.skip}
      </a>
      {bare ? null : <Header />}
      <main id="main">
        <Page />
        {bare ? null : <Contact />}
      </main>
    </div>
  );
}
