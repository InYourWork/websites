import { pagePath } from "../content/routes";
import { PageLink as Link } from "../components/PageLink";
import { useI18n } from "../i18n";
export default function NotFoundPage() {
  const { t } = useI18n();
  return (
    <section className="page">
      <div className="page-inner">
        <h1>{t.notFound}</h1>
        <Link to={pagePath("shop")}>{t.viewFullList}</Link>
      </div>
    </section>
  );
}
