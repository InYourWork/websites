import { site } from "../content";
import { SectionHeading } from "../components/SectionHeading";

/* Vineyard overview: quick facts plus the terraces that shape the wines.
   葡萄园概览：速览数据与决定酒款风格的坡地地块。 */
export function Vineyard() {
  return (
    <section id="vineyard" className="section container vineyard-section">
      <SectionHeading {...site.vineyard} />
      <h3 className="vineyard-facts-label">{site.ui.vineyardFacts}</h3>
      <dl className="vineyard-facts">
        {site.vineyard.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <div className="vineyard-terraces">
        {site.vineyard.terraces.map((terrace, index) => (
          <article key={terrace.title}>
            <span className="vineyard-index">0{index + 1}</span>
            <h3>{terrace.title}</h3>
            <p>{terrace.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
