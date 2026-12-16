import { usePrints } from "../content/use-prints";
import { useEffect, useRef } from "react";
import { GalleryEngine } from "../three/engine";
import { isSmall } from "../data/gallery";

export interface GalleryConfig {
  onState: (s: { mode?: string; focusedGi?: number | null }) => void;
  onOpenPrint: (
    gi: number,
    rect: { left: number; top: number; width: number; height: number },
    pi: number,
  ) => void;
  onEscape: () => void;
  isInteractive: () => boolean;
  onShowPill: (x: number, y: number) => void;
  onHidePill: () => void;
  onResize?: () => void;
}

// Bind canvas input and report scene state to React. / 绑定画布输入并向 React 报告场景状态。
export function useGallery(cfg: GalleryConfig) {
  const prints = usePrints();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const galleryRef = useRef<HTMLElement | null>(null);
  const engineRef = useRef<GalleryEngine | null>(null);
  const cbs = useRef(cfg);
  cbs.current = cfg;

  useEffect(() => {
    const engine = new GalleryEngine(canvasRef.current!, {
      onState: (s) => cbs.current.onState(s),
    });
    engineRef.current = engine;
    engine.prints = prints;
    engine.init();

    const gallery = galleryRef.current!;
    let downPt: { x: number; y: number } | null = null,
      sx = 0,
      sy = 0,
      startTh = 0,
      moved = 0;

    const onWheel = (e: WheelEvent) => {
      if (!cbs.current.isInteractive()) return;
      e.preventDefault();
      if (engine.mode === "focus") {
        engine.stepBack();
        return;
      }
      const d = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
      engine.nudge(d);
    };
    const onDown = (e: PointerEvent) => {
      downPt = { x: e.clientX, y: e.clientY };
      sx = e.clientX;
      sy = e.clientY;
      startTh = engine.target;
      moved = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!downPt) return;
      const dx = e.clientX - sx,
        dy = e.clientY - sy;
      moved = Math.max(moved, Math.abs(dx), Math.abs(dy));
      if (moved > 6) {
        if (engine.mode === "focus") engine.stepBack();
        gallery.classList.add("drag");
        const rate = isSmall() ? 0.0042 : 0.0022;
        engine.setTarget(
          startTh + (Math.abs(dx) > Math.abs(dy) ? dx : dy) * rate,
        );
      }
    };
    const onUp = (e: PointerEvent) => {
      gallery.classList.remove("drag");
      const dp = downPt;
      downPt = null;
      if (!dp) return;
      if (moved <= 6) handleClick(e.clientX, e.clientY);
    };
    const handleClick = (x: number, y: number) => {
      if (!engine.introDone || !cbs.current.isInteractive()) return;
      const gi = engine.pickAt(x, y);
      if (gi == null) {
        if (engine.mode === "focus") engine.stepBack();
        return;
      }
      if (engine.mode === "walk") {
        engine.focusOn(gi);
        return;
      }
      if (engine.mode === "focus" && engine.focused) {
        if (gi === engine.focused.gi)
          cbs.current.onOpenPrint(
            gi,
            engine.projectRect(gi),
            engine.groups[gi].pi,
          );
        else engine.focusOn(gi);
      }
    };
    const onHover = (e: PointerEvent) => {
      if (!engine.introDone || !cbs.current.isInteractive()) return;
      const gi = engine.pickAt(e.clientX, e.clientY);
      gallery.classList.toggle("over", gi != null);
      if (engine.mode === "focus" && engine.focused) {
        if (gi === engine.focused.gi) {
          if (!isSmall()) cbs.current.onShowPill(e.clientX, e.clientY);
          else cbs.current.onHidePill();
        } else cbs.current.onHidePill();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        cbs.current.onEscape();
        return;
      }
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        engine.snap(1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        engine.snap(-1);
      }
    };
    const onResize = () => {
      engine.resize(innerWidth, innerHeight);
      cbs.current.onResize && cbs.current.onResize();
    };

    gallery.addEventListener("wheel", onWheel, { passive: false });
    gallery.addEventListener("pointerdown", onDown);
    addEventListener("pointermove", onMove);
    addEventListener("pointerup", onUp);
    gallery.addEventListener("pointermove", onHover);
    addEventListener("keydown", onKey);
    addEventListener("resize", onResize);

    onResize();
    return () => {
      gallery.removeEventListener("wheel", onWheel);
      gallery.removeEventListener("pointerdown", onDown);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onUp);
      gallery.removeEventListener("pointermove", onHover);
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
      engine.dispose();
    };
  }, []);

  return { engineRef, canvasRef, galleryRef };
}
