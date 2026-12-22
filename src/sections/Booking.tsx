import { business, site } from "../content";
import { Arrow } from "../components/Arrow";

/* Practical visit details. Contact values are placeholder demo data and are labelled as
   such: the sample brand has no real desk, opening hours or reservations.
   到访信息。联系方式为示例占位并明确标注：虚构品牌没有真实前台、营业时间或预订。 */
export function Booking() {
  return (
    <section id="booking" className="section container booking-section">
      <div className="booking-grid">
        <div>
          <p className="eyebrow">{site.booking.eyebrow}</p>
          <h2>{site.booking.title}</h2>
          <p className="booking-description">{site.booking.description}</p>
          <dl className="booking-lines">
            {business.address && (
              <div>
                <dt>{site.booking.addressLabel}</dt>
                <dd>{business.address}</dd>
              </div>
            )}
            {business.phone && (
              <div>
                <dt>{site.booking.phoneLabel}</dt>
                <dd>{business.phone}</dd>
              </div>
            )}
            {business.email && (
              <div>
                <dt>{site.contact.emailLabel}</dt>
                <dd>
                  <a className="text-link" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
        <aside className="booking-side">
          <h3>{site.booking.hoursLabel}</h3>
          <dl className="booking-hours">
            {site.booking.hours.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="booking-note">
            <span className="demo-label">{site.ui.demoLabel}</span>
            {site.booking.note}
          </p>
          <a className="button primary" href="#contact">
            {site.hero.primary}
            <Arrow diagonal />
          </a>
        </aside>
      </div>
    </section>
  );
}
