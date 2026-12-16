import { pagePath } from "../content/routes";
import { PageLink as Link } from "../components/PageLink";
import { usePrints } from "../content/use-prints";
import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { useI18n } from "../i18n";
import PrintTile from "../components/PrintTile";

export default function ShopPage() {
  const PRINTS = usePrints();
  const { t, fmt } = useI18n();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const q = (params.get("q") ?? "").trim().toLowerCase();
  const rows = PRINTS.map((p, i) => ({ p, i })).filter(
    ({ p }) =>
      !q || p.t.toLowerCase().includes(q) || p.a.toLowerCase().includes(q),
  );

  return (
    <section className="page shop-page">
      <div className="page-inner">
        <button
          className="page-back"
          onClick={() => navigate(pagePath("home"))}
        >
          {t.backToGallery}
        </button>
        <h1 className="page-title">
          {q ? `${t.listTitle} · “${params.get("q")}”` : t.listTitle}
        </h1>
        {rows.length === 0 && <p>{t.emptySearch}</p>}
        <div className="l-grid">
          {rows.map(({ p, i }) => (
            <Link key={i} className="card" to={pagePath("print", String(i))}>
              <PrintTile i={i} className="cimg" />
              <div className="ct">{p.t}</div>
              <div className="ca">{p.a}</div>
              <div className="cp">{fmt(p.p)}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
