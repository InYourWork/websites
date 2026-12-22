import { site, asset, projectId } from "../content";
import { pageUrl } from "../content/links";

/* Garden project detail. / 花园项目详情。 */
export function ProjectPage() {
  const project = site.work.items.find((item) => item.id === projectId);
  if (!project)
    return (
      <section className="container section">
        <h1>{site.ui.notFound}</h1>
        <a className="text-link" href={pageUrl("projects")}>
          {site.ui.backProjects}
        </a>
      </section>
    );
  return (
    <article className="container project-detail">
      <nav className="breadcrumbs" aria-label={site.ui.navigation}>
        <a href={pageUrl()}>{site.ui.home}</a>
        <span>/</span>
        <a href={pageUrl("projects")}>{site.work.pageTitle}</a>
        <span>/</span>
        <span>{project.name}</span>
      </nav>
      <header className="detail-heading">
        <p className="eyebrow">
          {site.ui.projectLabel} / {project.category}
        </p>
        <h1>{project.name}</h1>
        <p>{project.summary}</p>
      </header>
      <img
        className="detail-cover"
        src={asset(project.image)}
        alt={project.imageAlt}
        data-reveal=""
      />
      <div className="detail-body" data-reveal="">
        <div>
          <h2>{site.ui.projectIntro}</h2>
          <p>{project.detail}</p>
          <h3 className="detail-subheading">{site.ui.projectNotes}</h3>
          <ul className="detail-notes">
            {project.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
        <aside>
          <h2>{site.ui.vineyardFacts}</h2>
          <dl className="detail-specs">
            <div>
              <dt>{site.ui.projectYear}</dt>
              <dd>{project.vintage}</dd>
            </div>
            <div>
              <dt>{site.ui.projectLocation}</dt>
              <dd>{project.region}</dd>
            </div>
            <div>
              <dt>{site.ui.projectCategory}</dt>
              <dd>{project.category}</dd>
            </div>
          </dl>
          <h3 className="detail-subheading">{site.ui.deliverables}</h3>
          <ul>
            {project.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>
      <a className="text-link" href={pageUrl("projects")}>
        ← {site.ui.backProjects}
      </a>
    </article>
  );
}
