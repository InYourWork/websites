import { pagePath } from "../content/routes";
import { useClientLayoutEffect } from "../hooks/use-layout-effect";
import { selectionLabels } from "../content/selection-labels";
import { usePrints } from "../content/use-prints";
import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import { useI18n } from "../i18n";
import { useCommerce } from "../commerce";
import { useUi } from "../ui";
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

/** Quick bag view shared by pages. / 页面共用的购物袋快捷视图。 */
export default function CartDrawer() {
  const PRINTS = usePrints();
  const { t, fmt } = useI18n();
  const navigate = useNavigate();
  const { lines, update, remove } = useCommerce();
  const { cartOpen, closeCart } = useUi();
  const total = lines.reduce((s, l) => s + l.unitPrice.amount * l.quantity, 0);

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartOpen, closeCart]);

  const viewCart = () => {
    closeCart();
    navigate(pagePath("cart"));
  };

  return (
    <>
      {cartOpen && <div className="drawer-backdrop" onClick={closeCart} />}
      <aside
        className={"drawer" + (cartOpen ? " open" : "")}
        role="dialog"
        aria-hidden={!cartOpen}
        aria-modal={cartOpen ? true : undefined}
        aria-label={t.yourBag}
      >
        <div className="dh">
          <h3>{t.yourBag}</h3>
          <button aria-label={t.bag} onClick={closeCart}>
            ✕
          </button>
        </div>
        <div className="ditems">
          {lines.length === 0 ? (
            <div className="dempty">{t.emptyBag}</div>
          ) : (
            lines.map((l) => {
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
                    <div className="ds">{selectionLabels(l.selections, t)}</div>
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
            })
          )}
        </div>
        {lines.length > 0 && (
          <div className="dfoot">
            <div className="sub">
              <span>{t.subtotal}</span>
              <span>{fmt(total)}</span>
            </div>
            <button className="co" onClick={viewCart}>
              {t.viewCart}
            </button>
            <button
              className="dlink"
              onClick={() => {
                closeCart();
                navigate(pagePath("shop"));
              }}
            >
              {t.continueShopping}
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
