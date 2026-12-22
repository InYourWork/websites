import { site, asset } from "../content";
import { SectionHeading } from "../components/SectionHeading";
import { Arrow } from "../components/Arrow";

/* Tasting and stay experiences, each linking to the booking section on the same page.
   品鉴与留宿体验，逐项指向当前页面的预订区块。 */
export function VisitExperiences() {
  return (
    <section id="visit" className="section container visit-section">
      <SectionHeading {...site.visit} />
      <div className="experience-grid">
        {site.visit.experiences.map((experience) => (
          <article className="experience" key={experience.id} data-reveal="">
            <div className="experience__media sb-media">
              <img
                src={asset(experience.image)}
                alt={experience.imageAlt}
                loading="lazy"
              />
            </div>
            <div className="experience-top">
              <h3>{experience.title}</h3>
              <span className="experience-duration">
                {site.ui.experienceDuration} · {experience.duration}
              </span>
            </div>
            <p>{experience.description}</p>
            <h4 className="experience-subheading">
              {site.ui.experienceIncludes}
            </h4>
            <ul className="experience-includes">
              {experience.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="experience-link" href="#contact">
              {site.hero.primary}
              <Arrow diagonal />
            </a>
          </article>
        ))}
      </div>
      <p className="visit-note">{site.visit.note}</p>
    </section>
  );
}
