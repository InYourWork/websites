import { site } from "../content";
import { VisitExperiences } from "../sections/VisitExperiences";
import { Booking } from "../sections/Booking";
import { Process } from "../sections/Process";
import { Faq } from "../sections/Faq";

export function VisitPage() {
  return (
    <>
      <div className="container page-title">
        <p className="eyebrow">{site.visit.eyebrow}</p>
        <h1>{site.visit.pageTitle}</h1>
      </div>
      <div className="page-flow">
        <VisitExperiences />
        <Process />
        <Booking />
        <Faq />
      </div>
    </>
  );
}
