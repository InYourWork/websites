import { pagePath } from "../content/routes";
import { Link } from "react-router-dom";
import { usePrints } from "../content/use-prints";
import React from "react";
import { useNavigate } from "react-router-dom";

import { useI18n } from "../i18n";
import PrintTile from "../components/PrintTile";

export default function WishlistPage() {
  const PRINTS = usePrints();
  const { t, fmt, wish, toggleWish } = useI18n();
  const navigate = useNavigate();
  const items = wish.map((i) => ({ p: PRINTS[i], i })).filter((x) => x.p);

  return (
    <section className="page wish-page">
      <div className="page-inner">
        <button
          className="page-back"
          onClick={() => navigate(pagePath("home"))}
        >
          {t.backToGallery}
        </button>
        <h1 className="page-title">{t.wishlist}</h1>
        {items.length === 0 ? (
          <div className="cart-empty">
            <p>{t.wishEmpty}</p>
          </div>
        ) : (
          <div className="l-grid">
            {items.map(({ p, i }) => (
              <div
                key={i}
                className="card"
                onClick={() => navigate(pagePath("print", String(i)))}
              >
                <PrintTile i={i} className="cimg" />
                <div className="ct">{p.t}</div>
                <div className="ca">{p.a}</div>
                <div className="cp">{fmt(p.p)}</div>
                <button
                  className="trash wish-remove"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWish(i);
                  }}
                >
                  {t.remove}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
