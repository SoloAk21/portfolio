import { lazy, Suspense, useId, useRef, useState } from "react";
import { FiArrowRight, FiCheck, FiLoader } from "react-icons/fi";
import { EMAIL } from "../data/site";
import { useApp } from "../lib/app-context";
import { useInViewport, useNearViewport } from "../lib/hooks";
import { TitleHeader } from "./ui";

const ContactExperience = lazy(() => import("../three/ContactExperience"));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const env = import.meta.env;
const SERVICE_ID = env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = env.VITE_EMAILJS_PUBLIC_KEY || env.VITE_EMAILJS_USER_ID;

function Field({ name, label, error, as = "input", ...props }) {
  const id = useId();
  const Tag = as;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-white-50">
        {label}
      </label>
      <Tag id={id} name={name} className="jsm-field" aria-invalid={error ? "true" : undefined} aria-describedby={error ? `${id}-err` : undefined} {...props} />
      <p id={`${id}-err`} role={error ? "alert" : undefined} className="min-h-5 text-sm text-[#ff6b6b]">
        {error}
      </p>
    </div>
  );
}

export default function Contact() {
  const { reduced } = useApp();
  const form = useRef(null);
  const art = useRef(null);
  const near = useNearViewport(art, "400px");
  const visible = useInViewport(art, "100px");
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const validate = (v) => {
    const e = {};
    if (!v.name.trim()) e.name = "Enter your name";
    if (!v.email.trim()) e.email = "Enter your email address";
    else if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email address, like you@example.com";
    if (!v.message.trim()) e.message = "Write a short message";
    return e;
  };
  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
    if (status !== "idle" && status !== "sending") setStatus("idle");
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
      setValues({ name: "", email: "", message: "" });
    } catch {
      setStatus("failed");
    }
  };
  const sending = status === "sending";

  return (
    <section id="contact" aria-labelledby="contact-title" className="padding-x section-padding mx-auto max-w-[110rem]">
      <TitleHeader id="contact-title" title="Get in Touch – Let’s Connect" sub="💬 Have questions or ideas? Let’s talk! 🚀" />
      <div className="mt-16 grid grid-cols-1 gap-10 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <div className="rounded-xl border border-line bg-surface p-8 md:p-10">
            <form ref={form} noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
              <Field name="name" label="Your name" placeholder="What’s your good name?" autoComplete="name" value={values.name} onChange={onChange} error={errors.name} />
              <Field name="email" type="email" label="Your email" placeholder="What’s your email address?" autoComplete="email" spellCheck={false} value={values.email} onChange={onChange} error={errors.email} />
              <Field as="textarea" name="message" rows={5} label="Your message" placeholder="How can I help you?" value={values.message} onChange={onChange} error={errors.message} />
              <button type="submit" disabled={sending} className="cta mt-2 w-full">
                <span className="dot" aria-hidden="true" />
                <span className="inline-flex items-center gap-2">
                  {sending && <FiLoader aria-hidden="true" className="animate-spin" />}
                  {sending ? "Sending…" : "Send message"}
                </span>
                <FiArrowRight aria-hidden="true" className="arrow size-5" />
              </button>
              <p aria-live="polite" className={`text-sm ${status === "sent" ? "text-[#7cffc4]" : "text-[#ff6b6b]"}`}>
                {status === "sent" && (
                  <span className="inline-flex items-center gap-2">
                    <FiCheck aria-hidden="true" /> Message sent. I’ll get back to you soon.
                  </span>
                )}
                {status === "failed" && <>The message didn’t send. Please email me at <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
                {status === "unconfigured" && <>The form isn’t connected yet. Please email me at <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
              </p>
            </form>
          </div>
        </div>
        <div ref={art} className="min-h-96 xl:col-span-7">
          <div className="relative size-full min-h-96 overflow-hidden rounded-3xl bg-[#cd7c2e] transition-colors hover:cursor-grab active:cursor-grabbing">
            {near && !reduced ? (
              <Suspense fallback={null}>
                <div className="absolute inset-0" aria-label="A 3D model of a retro computer on a desk. Drag to rotate it." role="img">
                  <ContactExperience active={visible} />
                </div>
              </Suspense>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
