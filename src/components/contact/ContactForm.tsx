import { useState, type FormEvent } from "react";

/** Form service URL (e.g. https://formspree.io/f/xxxx). See .env.example. */
const ENDPOINT: string | undefined = import.meta.env.VITE_CONTACT_ENDPOINT;

const LINKEDIN = "https://www.linkedin.com/in/muhammad-umer-iqbal-b73768185/";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "w-full rounded-sm border border-outline-variant bg-surface-container-lowest px-4 py-3 font-body text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";
const labelClass =
  "block mb-2 font-label text-xs uppercase tracking-widest text-on-surface-variant";

export const ContactForm = () => {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!ENDPOINT) return;

    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface-container-low rounded-xl p-6 md:p-10 border border-outline-variant/40 shadow-sm grid gap-6"
    >
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={150}
            autoComplete="email"
            className={fieldClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className={labelClass}>
          Subject
        </label>
        <input id="subject" name="subject" required maxLength={150} className={fieldClass} />
      </div>
      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={3000}
          className={fieldClass}
        />
      </div>

      {/* Honeypot: hidden from people, often filled in by spam bots. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />

      <button
        type="submit"
        disabled={!ENDPOINT || status === "sending"}
        className="cursor-pointer justify-self-start inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-3 rounded-sm font-label text-sm uppercase tracking-wider hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Sending…" : "Send message"}
        <span className="material-symbols-outlined text-sm">send</span>
      </button>

      <p role="status" className="font-body text-sm text-on-surface-variant empty:hidden">
        {status === "sent" && "Thanks, your message was sent. I will reply soon."}
        {(status === "error" || !ENDPOINT) && (
          <>
            {ENDPOINT
              ? "Your message could not be sent. Please try again, or "
              : "The form is not available yet. Please "}
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="text-primary underline">
              message me on LinkedIn
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
};
