import { pagePath } from "../content/routes";
import { PageLink as Link } from "./PageLink";
import { cropStyle } from "../utils/crop-style";
import { useClientLayoutEffect } from "../hooks/use-layout-effect";
import { usePrints } from "../content/use-prints";
import React, { useRef, useState } from "react";
import { OPTS, RM } from "../data/gallery";
import type { Sel } from "../data/gallery";
import { useI18n } from "../i18n";
import { applyCropToEl } from "../utils/crop";
import PrintTile from "./PrintTile";

export interface OpenRect {
  left: number;
  top: number;
  width: number;
  height: number;
}
interface Props {
  printIndex: number;
  openRect: OpenRect | null;
  onClose: () => void;
  onOpenPrint: (pi: number) => void;
  onAddToBag: (item: {
    i: number;
    size: string;
    frame: string;
    qty: number;
    paper: string;
    signature: string;
  }) => void;
}

export default function ProductPage({
  printIndex,
  openRect,
  onClose,
  onOpenPrint,
  onAddToBag,
}: Props) {
  const PRINTS = usePrints();
  const { t, fmt, inWish, toggleWish } = useI18n();
  const p = PRINTS[printIndex];
  const [sel, setSel] = useState<Sel>({
    Paper: 0,
    Size: 0,
    Signature: 0,
    Frame: 0,
  });
  const [qty, setQty] = useState(1);
  const [inRight, setInRight] = useState(true);
  const [revealed, setRevealed] = useState(true);
  const imgRef = useRef<HTMLDivElement | null>(null);
  const openRef = useRef(false);

  function reveal() {
    setInRight(true);
    setRevealed(true);
  }

  useClientLayoutEffect(() => {
    const target = imgRef.current;
    if (!target) return;
    if (openRef.current) {
      setRevealed(true);
      reveal();
      openRef.current = false;
      return;
    } // skip flyer on related-switch
    if (RM || !openRect) {
      setRevealed(true);
      reveal();
      return;
    }
    const r = target.getBoundingClientRect();
    const flyer = document.createElement("div");
    flyer.className = "flyer";
    flyer.style.cssText = `left:${openRect.left}px;top:${openRect.top}px;width:${openRect.width}px;height:${openRect.height}px;position:fixed`;
    applyCropToEl(flyer, printIndex);
    document.body.appendChild(flyer);
    target.classList.add("cloak");
    const dx = r.left - openRect.left,
      dy = r.top - openRect.top,
      sX = r.width / openRect.width,
      sY = r.height / openRect.height;
    const a = flyer.animate(
      [
        { transform: "translate(0,0) scale(1,1)" },
        { transform: `translate(${dx}px,${dy}px) scale(${sX},${sY})` },
      ],
      {
        duration: 300,
        easing: "cubic-bezier(.25,.75,.25,1)",
        fill: "forwards",
      },
    );
    a.onfinish = () => {
      flyer.remove();
      setRevealed(true);
    };
    const to = window.setTimeout(reveal, RM ? 0 : 1000);
    return () => {
      clearTimeout(to);
      if (flyer.isConnected) flyer.remove();
    };
  }, [printIndex]);

  const groups: { key: keyof Sel; label: string; values: string[] }[] = [
    { key: "Paper", label: t.paper, values: t.paperV },
    { key: "Size", label: t.size, values: OPTS.Size },
    { key: "Signature", label: t.signature, values: t.signatureV },
    { key: "Frame", label: t.frame, values: t.frameV },
  ];

  const optRow = (grp: { key: keyof Sel; label: string; values: string[] }) => (
    <div className="opt">
      <div className="olabel">
        {grp.label}: <b className="cur-val">{grp.values[sel[grp.key]]}</b>
      </div>
      <div className="chips">
        {grp.key === "Frame"
          ? grp.values.map((o, ix) => (
              <button
                key={ix}
                className={"fchip" + (ix === sel[grp.key] ? " on" : "")}
                onClick={() => setSel((s) => ({ ...s, [grp.key]: ix }) as Sel)}
              >
                <PrintTile
                  i={printIndex}
                  className={"thumb " + [" ", "ring1", "ring2"][ix]}
                />
                <span>{o}</span>
              </button>
            ))
          : grp.values.map((o, ix) => (
              <button
                key={ix}
                className={"chip" + (ix === sel[grp.key] ? " on" : "")}
                onClick={() => setSel((s) => ({ ...s, [grp.key]: ix }) as Sel)}
              >
                {o}
              </button>
            ))}
      </div>
    </div>
  );

  const band = PRINTS.map((_, i) => i)
    .filter((i) => i !== printIndex)
    .slice(0, 4);
  const saved = inWish(printIndex);
  const frameCls = ["", " frame1", " frame2"][sel.Frame] || "";

  return (
    <section id="page" className="open">
      <div className="p-wrap">
        <div className="p-grid">
          <div className="p-left">
            <div
              className={"p-img" + (revealed ? "" : " cloak") + frameCls}
              ref={imgRef}
              style={cropStyle(printIndex)}
            />
            <div className="p-meta" style={{ opacity: inRight ? 1 : 0 }}>
              <span>1 {t.of} 1</span>
              <span className="it" onClick={onClose}>
                <svg viewBox="0 0 24 24">
                  <path d="M12 2l9 5v10l-9 5-9-5V7z" />
                  <path d="M3 7l9 5 9-5" />
                  <path d="M12 12v10" />
                </svg>
                {t.viewRoom}
              </span>
              <span
                className={"it wish" + (saved ? " on" : "")}
                onClick={() => toggleWish(printIndex)}
              >
                {saved ? t.wishAdded : t.wishAdd}
              </span>
            </div>
          </div>
          <div className={"p-right" + (inRight ? " in" : "")}>
            <h1 className="p-title">{p.t}</h1>
            <div className="p-artist">
              {p.a}, {p.y}
            </div>
            <p className="p-desc">{p.desc}</p>
            <div className="p-price">{fmt(p.p)}</div>
            <div className="p-tax">{t.tax}</div>
            {groups.map((g) => (
              <div key={g.key}>{optRow(g)}</div>
            ))}
            <div className="buy">
              <div className="qty">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))}>
                  −
                </button>
                <span>{qty}</span>
                <button onClick={() => setQty((q) => Math.min(9, q + 1))}>
                  +
                </button>
              </div>
              <button
                className="add"
                onClick={() =>
                  onAddToBag({
                    i: printIndex,
                    size: OPTS.Size[sel.Size],
                    frame: OPTS.Frame[sel.Frame],
                    paper: OPTS.Paper[sel.Paper],
                    signature: OPTS.Signature[sel.Signature],
                    qty,
                  })
                }
              >
                {t.addToBag}
              </button>
            </div>
            <div className="acc">
              {t.accTitle.map((h, ix) => (
                <AccRow key={ix} h={h} body={t.accBody[ix]} />
              ))}
            </div>
          </div>
        </div>
        <div className={"band" + (inRight ? " in" : "")}>
          <h3>{t.collection}</h3>
          <div className="band-cards">
            {band.map((ii) => (
              <Link
                key={ii}
                className="card"
                to={pagePath("print", String(ii))}
              >
                <PrintTile i={ii} className="cimg" />
                <div className="ct">{PRINTS[ii].t}</div>
                <div className="ca">{PRINTS[ii].a}</div>
                <div className="cp">{fmt(PRINTS[ii].p)}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AccRow({ h, body }: { h: string; body: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  return (
    <div className={"row" + (open ? " open" : "")}>
      <button className="q" onClick={() => setOpen((o) => !o)}>
        {h}
        <span className="pm">+</span>
      </button>
      <div
        className="body"
        ref={ref}
        style={{
          maxHeight: open
            ? ref.current
              ? ref.current.scrollHeight + "px"
              : "9999px"
            : 0,
        }}
      >
        <p>{body}</p>
      </div>
    </div>
  );
}
