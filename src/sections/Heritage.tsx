import { site, asset } from "../content";

/* Heritage chapter: giant outline year, wide archival band, timeline rows.
   传承章节：巨型描边年份、宽幅档案影像带与时间线。 */
export function Heritage() {
  return (
    <section
      className="heritage"
      id="heritage"
      aria-labelledby="heritage-title"
    >
      <div className="container heritage-intro">
        <div>
          <p className="heritage-year" data-reveal>
            {site.heritage.year}
          </p>
        </div>
        <div>
          <p className="eyebrow" data-reveal>
            {site.heritage.eyebrow}
          </p>
          <h2 id="heritage-title" data-split="chars">
            {site.heritage.title}
          </h2>
          <p data-reveal>{site.heritage.description}</p>
        </div>
      </div>
      <figure className="heritage-media" data-wipe>
        <img
          src={asset(site.heritage.image)}
          alt={site.heritage.imageAlt}
          width="1536"
          height="1024"
          loading="lazy"
          data-parallax="0.06"
        />
        <figcaption>
          {site.heritage.year} — {site.heritage.timeline[4].year} ·{" "}
          {site.story.eyebrow}
        </figcaption>
      </figure>
      <div className="container timeline">
        {site.heritage.timeline.map((entry) => (
          <article key={entry.year} data-reveal>
            <span className="t-year">{entry.year}</span>
            <h3>{entry.title}</h3>
            <p>{entry.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
