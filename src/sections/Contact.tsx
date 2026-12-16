import { useRef, useState, type FormEvent } from "react";
import { site, business, locale } from "../content";
import { useSdk, useTrack } from "../integrations/SdkProvider";
import { Arrow } from "../components/Arrow";

type Status = "idle" | "sending" | "sent" | "error" | "offline";

export function Contact() {
  const email: string | null = business.email;
  const { backend, ready } = useSdk();
  const track = useTrack();
  const submitting = useRef(false);
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const copy = site.contact.form;

  const onSubmit = async (event: FormEvent) => {
    /* The browser submit is always suppressed: this study has no form backend.
       始终阻止浏览器提交：本研究没有表单后端。 */
    event.preventDefault();
    if (submitting.current) return;
    if (!ready || !backend?.submitLead) {
      setStatus("offline");
      return;
    }
    submitting.current = true;
    setStatus("sending");
    try {
      const result = await backend.submitLead({
        email: value.trim(),
        locale,
        source: "contact-study",
      });
      setStatus(result.ok ? "sent" : "error");
      track("contact_submit", { ok: result.ok, code: result.code });
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  };

  const message: Record<Exclude<Status, "idle">, string> = {
    sending: copy.sending,
    sent: copy.success,
    error: copy.error,
    offline: copy.offline,
  };

  return (
    <>
      <section id="contact" className="contact-section">
        <div className="container contact-inner">
          <div>
            <p className="eyebrow" data-reveal>
              {site.contact.eyebrow}
            </p>
            <h2 data-split="chars">{site.contact.title}</h2>
            <p data-reveal>{site.contact.description}</p>
          </div>
          <div className="contact-action">
            <form
              className="lead-form"
              onSubmit={onSubmit}
              data-ready={ready ? "true" : "false"}
            >
              <label className="lead-label" htmlFor="lead-email">
                {copy.label}
              </label>
              <div className="lead-row">
                <input
                  id="lead-email"
                  className="lead-input"
                  type="email"
                  autoComplete="email"
                  required
                  disabled={status === "sending"}
                  placeholder={copy.emailPlaceholder}
                  value={value}
                  onChange={(event) => {
                    if (submitting.current) return;
                    setValue(event.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                />
                <button
                  className="button primary"
                  type="submit"
                  disabled={status === "sending"}
                  data-magnetic
                >
                  {copy.submit}
                  <Arrow diagonal />
                </button>
              </div>
              <p className="lead-status" role="status" data-status={status}>
                {status === "idle" ? copy.consent : message[status]}
              </p>
            </form>
            {email ? (
              <a
                className="text-link"
                href={`mailto:${email}`}
                style={{ marginTop: 22, display: "inline-flex" }}
              >
                {site.contact.emailLabel}
                <Arrow diagonal />
              </a>
            ) : null}
            <p>{email ?? site.brand.descriptor}</p>
          </div>
        </div>
      </section>
      <footer className="container footer">
        <div className="footer-top">
          <span className="footer-brand">
            {site.brand.name}
            <small>{site.brand.english}</small>
          </span>
          <a href="#top">
            {site.ui.backTop}
            <Arrow diagonal />
          </a>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.brand.copyright}
          </span>
          <p>{site.contact.note}</p>
        </div>
      </footer>
    </>
  );
}
