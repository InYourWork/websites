/* Dependency-free scroll motion engine: split-text reveals, parallax, pinned
   horizontal gallery, counters, magnetic buttons, cursor, marquee.
   无第三方依赖的滚动动效引擎：文字切分入场、视差、横向钉住画廊、数字滚动、
   磁吸按钮、自定义光标、跑马灯。 */

type Cleanup = () => void;

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Split every character into animated spans. 将文字切分为逐字符动画节点。 */
function splitChars(el: HTMLElement, baseDelay: number) {
  const text = el.textContent ?? "";
  el.textContent = "";
  let index = 0;
  for (const word of text.split(/(\s+)/)) {
    if (!word) continue;
    if (/^\s+$/.test(word)) {
      el.appendChild(document.createTextNode(" "));
      continue;
    }
    const wordEl = document.createElement("span");
    wordEl.className = "split-word";
    for (const char of word) {
      const charEl = document.createElement("span");
      charEl.className = "split-char";
      charEl.textContent = char;
      charEl.style.transitionDelay = `${baseDelay + index * 28}ms`;
      wordEl.appendChild(charEl);
      index += 1;
    }
    el.appendChild(wordEl);
  }
}

/* One shared rAF loop drives every scroll-linked effect. 共享 rAF 循环驱动全部滚动效果。 */
function scrollEngine() {
  const parallax = Array.from(
    document.querySelectorAll<HTMLElement>("[data-parallax]"),
  );
  const pinned = Array.from(
    document.querySelectorAll<HTMLElement>("[data-pin]"),
  );
  const header = document.querySelector<HTMLElement>(".header");
  const bar = document.querySelector<HTMLElement>("#scroll-progress .bar");
  let ticking = false;

  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    for (const el of parallax) {
      const speed = parseFloat(el.dataset.parallax || "0.15");
      const rect = el.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - vh / 2) * -speed;
      el.style.setProperty("--py", `${offset.toFixed(1)}px`);
    }
    for (const section of pinned) {
      const track = section.querySelector<HTMLElement>("[data-pin-track]");
      const viewport = section.querySelector<HTMLElement>("[data-pin-view]");
      if (!track || !viewport) continue;
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - viewport.offsetHeight;
      const progress = Math.min(
        1,
        Math.max(0, -rect.top / Math.max(1, scrollable)),
      );
      const distance = Math.max(
        0,
        track.scrollWidth - viewport.clientWidth + 24,
      );
      track.style.transform = `translate3d(${(-progress * distance).toFixed(1)}px,0,0)`;
      viewport.style.setProperty("--pin", progress.toFixed(4));
    }
    if (header) header.classList.toggle("is-stuck", window.scrollY > 40);
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? (window.scrollY / max).toFixed(4) : 0})`;
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}

/* Animate plain integers only; preserve formatted or textual business values.
   仅对普通整数做动效，保留格式化数值与业务文本。 */
export function counterTarget(value: string): number | null {
  if (!/^(?:0|[1-9]\d*)$/.test(value)) return null;
  const target = Number(value);
  return Number.isSafeInteger(target) ? target : null;
}

/* Count up when the element enters the viewport. 进入视口后数字滚动。 */
function counters(): Cleanup {
  const items = Array.from(
    document.querySelectorAll<HTMLElement>("[data-count]"),
  );
  if (!items.length) return () => {};
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const el = entry.target as HTMLElement;
        const original = el.dataset.count ?? "";
        const target = counterTarget(original);
        if (target === null) continue;
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / 1400);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent =
            p === 1 ? original : String(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    },
    { threshold: 0.5 },
  );
  items.forEach((item) => observer.observe(item));
  return () => observer.disconnect();
}

/* Duplicate the marquee group for a seamless CSS loop. 复制跑马灯组实现无缝循环。 */
function marquees() {
  for (const el of document.querySelectorAll<HTMLElement>("[data-marquee]")) {
    if (el.dataset.marqueeReady) continue;
    el.dataset.marqueeReady = "1";
    const group = el.querySelector(".marquee-group");
    if (group) el.appendChild(group.cloneNode(true) as Node);
  }
}

/* Magnetic hover for buttons. 按钮磁吸跟随。 */
function magnetic(): Cleanup {
  const fine = window.matchMedia("(pointer: fine)").matches;
  if (!fine) return () => {};
  const listeners: Array<[HTMLElement, (e: MouseEvent) => void, () => void]> =
    [];
  for (const el of document.querySelectorAll<HTMLElement>("[data-magnetic]")) {
    const move = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${(x * 0.25).toFixed(1)}px, ${(y * 0.3).toFixed(1)}px)`;
    };
    const leave = () => {
      el.style.transform = "";
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    listeners.push([el, move, leave]);
  }
  return () => {
    for (const [el, move, leave] of listeners) {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    }
  };
}

/* Dot + ring custom cursor on precise pointers. 精确指针下的圆点跟随光标。 */
function cursor(): Cleanup {
  if (!window.matchMedia("(pointer: fine)").matches) return () => {};
  const dot = document.createElement("div");
  dot.className = "cursor-dot";
  dot.setAttribute("aria-hidden", "true");
  document.body.appendChild(dot);
  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let dx = x;
  let dy = y;
  let frame = 0;
  const onMove = (event: MouseEvent) => {
    x = event.clientX;
    y = event.clientY;
    const interactive = (event.target as HTMLElement | null)?.closest(
      "a,button,[data-magnetic],summary",
    );
    dot.classList.toggle("is-hot", Boolean(interactive));
  };
  const loop = () => {
    dx += (x - dx) * 0.16;
    dy += (y - dy) * 0.16;
    dot.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    frame = requestAnimationFrame(loop);
  };
  window.addEventListener("mousemove", onMove);
  frame = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("mousemove", onMove);
    dot.remove();
  };
}

/* Split large headlines and register reveal states with one observer.
   切分大标题并用同一个观察器驱动入场状态。 */
function reveals(): Cleanup {
  let delay = 0;
  for (const el of document.querySelectorAll<HTMLElement>("[data-split]")) {
    splitChars(el, delay);
    delay += 120;
  }
  const targets = Array.from(
    document.querySelectorAll<HTMLElement>(
      "[data-split], [data-reveal], [data-wipe]",
    ),
  );
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.01, rootMargin: "0px 0px -4% 0px" },
  );
  targets.forEach((target) => observer.observe(target));
  /* Belt-and-braces: tall wipe figures also reveal from the scroll loop.
     双保险：高擦除图块在滚动循环内按视口位置补触发。 */
  const wipes = Array.from(
    document.querySelectorAll<HTMLElement>("[data-wipe]"),
  );
  const wipeCheck = () => {
    const vh = window.innerHeight;
    for (const el of wipes) {
      if (el.classList.contains("is-in")) continue;
      if (el.getBoundingClientRect().top < vh - 40) el.classList.add("is-in");
    }
  };
  wipeCheck();
  window.addEventListener("scroll", wipeCheck, { passive: true });
  const off = () => window.removeEventListener("scroll", wipeCheck);
  /* Hero content is above the fold: reveal on the next frames after paint.
     首屏内容不等滚动，在绘制后立即逐层入场。 */
  requestAnimationFrame(() => {
    for (const el of document.querySelectorAll<HTMLElement>(
      ".hero [data-split], .hero [data-reveal]",
    ))
      el.classList.add("is-in");
  });
  return () => {
    observer.disconnect();
    off();
  };
}

export function initMotion(): Cleanup {
  if (typeof window === "undefined") return () => {};
  if (reducedMotion()) return () => {};
  document.documentElement.classList.add("js-motion");
  marquees();
  const cleanups = [
    reveals(),
    scrollEngine(),
    counters(),
    magnetic(),
    cursor(),
  ];
  return () => cleanups.forEach((fn) => fn());
}
