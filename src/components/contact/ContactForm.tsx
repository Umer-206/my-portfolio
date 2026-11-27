import { Fragment, useCallback, useState, type FormEvent } from "react";
import { Toast, type ToastData } from "../common/Toast";
import { CountrySelect } from "./CountrySelect";

/** Form service URL (e.g. https://formspree.io/f/xxxx). See .env.example. */
const ENDPOINT: string | undefined = import.meta.env.VITE_CONTACT_ENDPOINT;

const LINKEDIN = "https://www.linkedin.com/in/muhammad-umer-iqbal-b73768185/";

const MESSAGE_LIMIT = 3000;

const fieldClass =
  "peer w-full rounded-lg border border-outline-variant/70 bg-surface-container-low/60 py-3.5 pl-12 pr-4 font-body text-on-surface placeholder:text-outline/70 transition-all hover:border-outline focus:border-primary focus:bg-surface-container-lowest focus:outline-none focus:ring-4 focus:ring-primary/10";
const labelClass =
  "mb-2 block font-label text-xs font-semibold uppercase tracking-widest text-on-surface-variant";
const iconClass =
  "material-symbols-outlined pointer-events-none absolute left-4 top-3.5 text-xl text-outline transition-colors peer-focus:text-primary";

const FIELDS = [
  { name: "name", label: "Name", type: "text", icon: "person", placeholder: "Your full name", max: 100, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", icon: "mail", placeholder: "you@company.com", max: 150, autoComplete: "email" },
  {
    name: "whatsapp",
    label: "WhatsApp number",
    optional: true,
    type: "tel",
    icon: "call",
    placeholder: "+92 300 1234567",
    max: 20,
    autoComplete: "tel",
    // Digits with an optional leading +, spaces, dashes or brackets.
    pattern: String.raw`\+?[0-9 \(\)\-]{7,20}`,
    title: "Enter your number with country code, e.g. +92 300 1234567",
  },
  { name: "subject", label: "Subject", type: "text", icon: "edit_note", placeholder: "What is this about?", max: 150, autoComplete: "off" },
];

export const ContactForm = () => {
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<ToastData | null>(null);
  const [length, setLength] = useState(0);

  const closeToast = useCallback(() => setToast(null), []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!ENDPOINT) return;

    const form = event.currentTarget;
    setSending(true);
    setToast(null);
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      form.reset();
      setLength(0);
      setToast({
        id: Date.now(),
        type: "success",
        title: "Message sent",
        message: "Thanks for reaching out. I will reply soon.",
      });
    } catch {
      setToast({
        id: Date.now(),
        type: "error",
        title: "Message not sent",
        message: (
          <>
            Please try again, or <LinkedInLink />.
          </>
        ),
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="grid content-start gap-6 p-6 sm:p-10 lg:p-12">
        <div className="grid gap-6 sm:grid-cols-2">
          {FIELDS.map((field) => (
            <Fragment key={field.name}>
              {/* Country sits before Subject, so tab order matches the layout. */}
              {field.name === "subject" && (
                <div>
                  <label htmlFor="country" className={labelClass}>
                    Country
                  </label>
                  <CountrySelect className={fieldClass} iconClass={iconClass} />
                </div>
              )}
              <div className={field.name === "subject" ? "sm:col-span-2" : ""}>
                <label htmlFor={field.name} className={labelClass}>
                  {field.label}
                  {field.optional && <span className="font-normal normal-case"> (optional)</span>}
                </label>
                <div className="relative">
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    required={!field.optional}
                    pattern={field.pattern}
                    title={field.title}
                    maxLength={field.max}
                    autoComplete={field.autoComplete}
                    className={fieldClass}
                  />
                  <span aria-hidden="true" className={iconClass}>
                    {field.icon}
                  </span>
                </div>
              </div>
            </Fragment>
          ))}
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>
            Message
          </label>
          <div className="relative">
            <textarea
              id="message"
              name="message"
              placeholder="Tell me about your project, role or question..."
              required
              rows={6}
              maxLength={MESSAGE_LIMIT}
              onChange={(event) => setLength(event.target.value.length)}
              className={`${fieldClass} resize-y`}
            />
            <span aria-hidden="true" className={iconClass}>
              chat
            </span>
          </div>
          <p className="mt-1 text-right font-label text-xs tabular-nums text-outline">
            {length} / {MESSAGE_LIMIT}
          </p>
        </div>

        {/* Honeypot: hidden from people, often filled in by spam bots. */}
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />

        <button
          type="submit"
          disabled={!ENDPOINT || sending}
          aria-busy={sending}
          className="group inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-primary to-primary-container px-8 py-4 font-label text-sm font-semibold uppercase tracking-widest text-on-primary shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
        >
          {sending ? "Sending…" : "Send message"}
          {sending ? (
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-on-primary/40 border-t-on-primary"
            />
          ) : (
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1"
            >
              send
            </span>
          )}
        </button>

        {!ENDPOINT && (
          <p role="status" className="font-body text-sm text-on-surface-variant">
            The form is not available yet. Please <LinkedInLink />.
          </p>
        )}
      </form>

      <Toast toast={toast} onClose={closeToast} />
    </>
  );
};

const LinkedInLink = () => (
  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="text-primary underline">
    message me on LinkedIn
  </a>
);
