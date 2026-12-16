import { Fragment } from "react";
import { site, asset } from "../content";

/* Pinned horizontal archive: photos and chapter cards scrub sideways while
   the section stays in view; collapses to a column on small screens.
   钉住式横向档案：照片与章节卡随滚动横向推进；窄屏折叠为纵向。 */
export function Archive() {
  const chapters = [
    site.heritage.timeline[1],
    site.heritage.timeline[2],
    site.heritage.timeline[3],
  ];
  return (
    <section className="archive" id="archive" aria-labelledby="archive-title">
      <div className="container archive-intro">
        <p className="eyebrow" data-reveal>
          {site.gallery.eyebrow}
        </p>
        <h2 id="archive-title" data-split="chars">
          {site.gallery.title}
        </h2>
        <p data-reveal>{site.gallery.description}</p>
      </div>
      <div className="gallery-pin" data-pin>
        <div className="gallery-view" data-pin-view>
          <div className="gallery-track" data-pin-track>
            {site.gallery.items.map((item, index) => (
              <Fragment key={item.index}>
                <figure
                  className={
                    index === 1 || index === 4
                      ? "gallery-card tall"
                      : "gallery-card"
                  }
                >
                  <span className="g-index" aria-hidden="true">
                    {item.index}
                  </span>
                  <img
                    src={asset(item.image)}
                    alt={item.imageAlt}
                    width={index === 1 || index === 4 ? 1536 : 1024}
                    height={index === 1 || index === 4 ? 1024 : 1536}
                    loading="lazy"
                  />
                  <figcaption>{item.caption}</figcaption>
                </figure>
                {index % 2 === 1 && chapters[(index - 1) / 2] && (
                  <div className="gallery-chapter">
                    <span className="c-year">
                      {chapters[(index - 1) / 2].year}
                    </span>
                    <h3>{chapters[(index - 1) / 2].title}</h3>
                    <p>{chapters[(index - 1) / 2].text}</p>
                  </div>
                )}
              </Fragment>
            ))}
          </div>
          <div className="container">
            <div className="gallery-progress" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
