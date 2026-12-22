import type { CSSProperties } from "react";
import { site } from "../content";
import { SectionHeading } from "../components/SectionHeading";

/* Garden overview and seasonal growing areas. / 园区概览与季节种植区域。 */
export function Vineyard() {
  return (
    <section
      id="vineyard"
      className="section container vineyard-section"
      style={{
        background: "linear-gradient(180deg, var(--wisteria-mist), #ffffff)",
        borderRadius: "var(--radius-xl)",
        paddingInline: "clamp(20px, 4vw, 48px)",
      }}
    >
      <SectionHeading {...site.vineyard} />
      <h3 className="vineyard-facts-label" data-reveal="">
        {site.ui.vineyardFacts}
      </h3>
      <dl className="vineyard-facts" data-reveal="">
        {site.vineyard.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <div className="vineyard-terraces">
        {site.vineyard.terraces.map((terrace, index) => (
          <article
            key={terrace.title}
            data-reveal=""
            style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
          >
            <span className="vineyard-index">0{index + 1}</span>
            <h3>{terrace.title}</h3>
            <p>{terrace.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
