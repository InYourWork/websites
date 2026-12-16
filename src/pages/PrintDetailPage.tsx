import { pagePath } from "../content/routes";
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductPage from "../components/ProductPage";
import { PRINTS } from "../data/gallery";
import { useI18n } from "../i18n";
import { useCommerce } from "../commerce";
import { useUi } from "../ui";

export default function PrintDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useI18n();
  const commerce = useCommerce();
  const { openCart } = useUi();

  const pi = Number(id);
  if (!Number.isInteger(pi) || pi < 0 || pi >= PRINTS.length) {
    return (
      <section className="page detail-page">
        <div className="page-inner">
          <h2 className="page-title">404</h2>
          <button
            className="page-back"
            onClick={() => navigate(pagePath("shop"))}
          >
            {t.viewFullList}
          </button>
        </div>
      </section>
    );
  }

  const back = () => navigate(pagePath("home"));

  return (
    <>
      <ProductPage
        printIndex={pi}
        openRect={null}
        onClose={back}
        onOpenPrint={(next: number) =>
          navigate(pagePath("print", String(next)))
        }
        onAddToBag={(item: {
          i: number;
          size: string;
          frame: string;
          qty: number;
          paper: string;
          signature: string;
        }) => {
          commerce.add(
            String(item.i),
            {
              size: item.size,
              frame: item.frame,
              paper: item.paper,
              signature: item.signature,
            },
            item.qty,
          );
          openCart();
        }}
      />
    </>
  );
}
