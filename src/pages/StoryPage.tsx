import { site } from "../content";
import { About } from "../sections/About";

export function StoryPage() {
  return (
    <>
      <div className="container page-title">
        <p className="eyebrow">{site.story.eyebrow}</p>
        <h1>{site.story.pageTitle}</h1>
      </div>
      <div className="page-flow">
        <section className="container story-lead">
          <p>{site.story.lead}</p>
        </section>
        <section className="container section story-body">
          {site.story.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
        <section className="container section">
          <h2 className="story-subheading">{site.ui.storyTimeline}</h2>
          <ol className="story-timeline">
            {site.story.timeline.map((entry) => (
              <li key={entry.year}>
                <span className="story-year">{entry.year}</span>
                <div className="story-entry">
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section className="container section story-quote">
          <blockquote>
            <p>{site.story.quote}</p>
            <footer>{site.story.signature}</footer>
          </blockquote>
        </section>
        <About />
      </div>
    </>
  );
}
