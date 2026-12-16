import { pagePath } from "../content/routes";
import { useClientLayoutEffect } from "../hooks/use-layout-effect";
import { selectionLabels } from "../content/selection-labels";
import { usePrints } from "../content/use-prints";
import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import { useI18n } from "../i18n";
import { useCommerce } from "../commerce";
import { applyCropToEl } from "../utils/crop";

function Thumb({ i }: { i: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useClientLayoutEffect(() => {
    applyCropToEl(ref.current, i);
  }, [i]);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => applyCropToEl(el, i));
    ro.observe(el);
    return () => ro.disconnect();
  }, [i]);
  return <div className="dthumb" ref={ref} />;
}

export default function CartPage() {
  const PRINTS = usePrints();
  const { t, fmt } = useI18n();
  const navigate = useNavigate();
  const { lines, update, remove, checkout, checkoutState, lastResult, error } =
    useCommerce();
  const total = lines.reduce((s, l) => s + l.unitPrice.amount * l.quantity, 0);

  return (
    <section className="page cart-page">
      <div className="page-inner">
        <button
          className="page-back"
          onClick={() => navigate(pagePath("home"))}
        >
          {t.backToGallery}
        </button>
        <h1 className="page-title">{t.yourBag}</h1>

        {lines.length === 0 ? (
          <div className="cart-empty">
            <p>{t.emptyBag}</p>
            <button className="co" onClick={() => navigate(pagePath("shop"))}>
              {t.viewFullList}
            </button>
          </div>
        ) : (
          <div className="cart-grid">
            <div className="cart-lines">
              {lines.map((l) => {
                const idx = l.artworkIndex ?? Number(l.productId);
                const p = PRINTS[idx];

                return (
                  <div key={l.id} className="ditem">
                    <Thumb i={idx} />
                    <div className="dinfo">
                      <div className="dtop">
                        <div className="dt">{p?.t || l.title}</div>
                        <div className="dprice">{fmt(l.unitPrice.amount)}</div>
                      </div>
                      <div className="da">{p?.a}</div>
                      <div className="ds">
                        {selectionLabels(l.selections, t)}
                      </div>
                      <div className="drow">
                        <div className="dqty">
                          <button onClick={() => update(l.id, l.quantity - 1)}>
                            −
                          </button>
                          <span>{l.quantity}</span>
                          <button onClick={() => update(l.id, l.quantity + 1)}>
                            +
                          </button>
                        </div>
                        <button className="trash" onClick={() => remove(l.id)}>
                          {t.remove}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <aside className="cart-summary">
              <div className="sub">
                <span>{t.subtotal}</span>
                <span>{fmt(total)}</span>
              </div>
              <button
                className="co"
                disabled={checkoutState === "loading"}
                onClick={() => {
                  void checkout().catch(() => undefined);
                }}
              >
                {checkoutState === "loading" ? t.checkoutBusy : t.checkout}
              </button>
              <button
                className="ghost"
                onClick={() => navigate(pagePath("shop"))}
              >
                {t.continueShopping}
              </button>
              {checkoutState === "done" && lastResult?.ok && (
                <p className="co-msg ok">{t.checkoutComplete}</p>
              )}
              {(checkoutState === "error" || error) && (
                <p className="co-msg err">{error ?? t.checkoutFailed}</p>
              )}
              {checkoutState === "idle" && !error && (
                <p className="co-note">{t.checkoutHint}</p>
              )}
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
