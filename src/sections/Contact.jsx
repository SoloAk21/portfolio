import { useId, useRef, useState } from "react";
import { t } from "../content/copy";
import { FiArrowUpRight, FiCheck, FiCopy, FiLoader } from "react-icons/fi";
import { gsap, SplitText, useGSAP } from "../lib/gsap";
import { CONTACT_LINKS, EMAIL } from "../data/site";
import SectionMark from "../components/SectionMark";
import Magnetic from "../components/Magnetic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const env = import.meta.env;
const SERVICE_ID = env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = env.VITE_EMAILJS_TEMPLATE_ID;
// VITE_EMAILJS_USER_ID is the old name of the public key; still read so existing deploys keep working.
const PUBLIC_KEY = env.VITE_EMAILJS_PUBLIC_KEY || env.VITE_EMAILJS_USER_ID;

function Field({ name, label, error, as = "input", ...props }) {
  const id = useId();
  const Tag = as;
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <Tag
        id={id}
        name={name}
        className="field"
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        {...props}
      />
      <p id={`${id}-err`} role={error ? "alert" : undefined} className="mt-2 min-h-5 text-sm text-danger">
        {error}
      </p>
    </div>
  );
}

export default function Contact() {
  const root = useRef(null);
  const form = useRef(null);
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed | unconfigured
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create("[data-contact-title]", { type: "lines,words", mask: "lines", aria: "none" });
        gsap.from(split.words, {
          yPercent: 110,
          stagger: 0.06,
          duration: 1.3,
          scrollTrigger: { trigger: "[data-contact-title]", start: "top 85%" },
        });
        gsap.fromTo(
          "[data-contact-title]",
          { xPercent: 4 },
          { xPercent: -4, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }
        );
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [], revertOnUpdate: true }
  );

  const validate = (v) => {
    const e = {};
    if (!v.name.trim()) e.name = t("contact.errors.name");
    if (!v.email.trim()) e.email = t("contact.errors.email");
    else if (!EMAIL_RE.test(v.email.trim())) e.email = t("contact.errors.emailInvalid");
    if (!v.message.trim()) e.message = t("contact.errors.message");
    return e;
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
    if (status === "failed" || status === "sent") setStatus("idle");
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus("unconfigured");
      return;
    }
    setStatus("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, values, { publicKey: PUBLIC_KEY });
      setStatus("sent");
      setValues({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("failed");
    }
  };

  const sending = status === "sending";

  return (
    <section id="contact" ref={root} aria-labelledby="contact-title" className="relative overflow-hidden py-28 md:py-44">
      <div className="shell">
        <SectionMark n={4}>{t("contact.mark")}</SectionMark>
        <h2
          id="contact-title"
          data-contact-title
          className="display-xl mt-8 max-w-[11ch] pb-[0.08em] !leading-[0.98] text-ink"
        >
          {t("contact.title")}
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-14">
          <a
            href={`mailto:${EMAIL}`}
            className="roll break-all font-display text-[clamp(1.35rem,3.6vw,3.25rem)] font-semibold tracking-[-0.03em] text-ink"
          >
            <span data-text={EMAIL}>{EMAIL}</span>
          </a>
          <button type="button" onClick={copy} className="btn btn-ghost !min-h-11 text-sm">
            {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
            <span aria-live="polite">{copied ? t("contact.copied") : t("contact.copy")}</span>
          </button>
        </div>

        <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <p className="max-w-[32ch] text-lg text-muted">{t("contact.intro")}</p>
            <h3 className="mt-12 text-sm font-semibold text-ink">{t("contact.direct")}</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {CONTACT_LINKS.map(({ id, label, handle, icon: Icon, href }) => (
                <li key={id}>
                  <a
                    href={href}
                    target={id === "email" ? undefined : "_blank"}
                    rel="noreferrer"
                    className="group flex items-center gap-4 py-4 text-ink"
                  >
                    <Icon aria-hidden="true" className="size-5 text-accent" />
                    <span className="flex-1">
                      <span className="block text-sm text-muted">{label}</span>
                      <span className="break-all">{handle}</span>
                    </span>
                    <FiArrowUpRight
                      aria-hidden="true"
                      className="size-5 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form ref={form} noValidate onSubmit={onSubmit} className="grid gap-6 md:col-span-7 md:col-start-6 md:grid-cols-2 md:gap-x-10">
            <Field name="name" label={t("contact.name")} placeholder={t("contact.namePh")} autoComplete="name" value={values.name} onChange={onChange} error={errors.name} />
            <Field
              name="email"
              type="email"
              label={t("contact.email")}
              placeholder={t("contact.emailPh")}
              autoComplete="email"
              spellCheck={false}
              value={values.email}
              onChange={onChange}
              error={errors.email}
            />
            <div className="md:col-span-2">
              <Field name="phone" type="tel" label={t("contact.phone")} placeholder={t("contact.phonePh")} autoComplete="tel" value={values.phone} onChange={onChange} />
            </div>
            <div className="md:col-span-2">
              <Field
                as="textarea"
                name="message"
                rows={4}
                label={t("contact.message")}
                placeholder={t("contact.messagePh")}
                value={values.message}
                onChange={onChange}
                error={errors.message}
                className="field resize-y"
              />
            </div>

            <div className="flex flex-col items-start gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
              <p aria-live="polite" className={`max-w-[40ch] text-sm ${status === "sent" ? "text-accent" : "text-danger"}`}>
                {status === "sent" && (
                  <span className="inline-flex items-center gap-2">
                    <FiCheck aria-hidden="true" /> {t("contact.sent")}
                  </span>
                )}
                {status === "failed" && (
                  <>
                    {t("contact.failed")}{" "}
                    <a className="link-underline text-ink" href={`mailto:${EMAIL}`}>
                      {EMAIL}
                    </a>
                  </>
                )}
                {status === "unconfigured" && (
                  <>
                    {t("contact.notConfigured")}{" "}
                    <a className="link-underline text-ink" href={`mailto:${EMAIL}`}>
                      {EMAIL}
                    </a>
                  </>
                )}
              </p>
              <Magnetic>
                <button type="submit" disabled={sending} className="btn btn-primary">
                  {sending && <FiLoader aria-hidden="true" className="animate-spin" />}
                  {sending ? t("contact.sending") : t("contact.send")}
                </button>
              </Magnetic>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
