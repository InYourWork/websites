import { site } from "../content";
import { Booking } from "../sections/Booking";
import { VisitExperiences } from "../sections/VisitExperiences";

/* Booking overview. There is no form backend in this deployment, so nothing is submitted
   and no response is promised: the page only lists the sample contact entries.
   预订总览。当前部署没有表单后端，不会提交任何信息，也不承诺回复，仅提供示例联系入口。 */
export function ContactPage() {
  return (
    <>
      <div className="container page-title">
        <p className="eyebrow">{site.booking.eyebrow}</p>
        <h1>{site.booking.pageTitle}</h1>
      </div>
      <div className="page-flow">
        <Booking />
        <VisitExperiences />
      </div>
    </>
  );
}
