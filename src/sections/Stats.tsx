import { site } from "../content";

export function Stats() {
  return (
    <section className="stats" id="pioneers" aria-labelledby="stats-title">
      <div className="container">
        <p className="eyebrow" data-reveal>
          {site.stats.eyebrow}
        </p>
        <h2 id="stats-title" data-split="chars">
          {site.stats.title}
        </h2>
        <div className="stats-grid">
          {site.stats.items.map((item) => (
            <div key={item.label} data-reveal>
              <p className="stat-number">
                {item.prefix && (
                  <span className="stat-prefix">{item.prefix}</span>
                )}
                <span data-count={item.value}>{item.value}</span>
                {item.suffix && (
                  <span className="stat-suffix">{item.suffix}</span>
                )}
              </p>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
        <p className="claim">{site.ui.claim}</p>
      </div>
    </section>
  );
}
