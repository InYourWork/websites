import { site } from "../content";
import { PageHero } from "../components/PageHero";
import { VisitExperiences } from "../sections/VisitExperiences";
import { Booking } from "../sections/Booking";
import { Process } from "../sections/Process";
import { Faq } from "../sections/Faq";

export function VisitPage() {
  return (
    <>
      <PageHero
        eyebrow={site.visit.eyebrow}
        title={site.visit.pageTitle}
        lead={site.visit.intro}
        image={site.visit.hero.image}
        imageAlt={site.visit.hero.imageAlt}
      />
      <div className="page-flow">
        <VisitExperiences />
        <Process />
        <Booking />
        <Faq />
      </div>
    </>
  );
}
