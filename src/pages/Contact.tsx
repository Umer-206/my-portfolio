import { ContactForm } from "../components/contact/ContactForm";
import { ContactHeader } from "../components/contact/ContactHeader";
import { ContactInfo } from "../components/contact/ContactInfo";

export const Contact = () => {
  return (
    <main className="flex-grow pt-32 pb-24 page-shell">
      <ContactHeader />
      <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-3xl border border-outline-variant/40 bg-surface-container-lowest shadow-2xl shadow-on-surface/10 lg:grid-cols-[2fr_3fr]">
        <ContactInfo />
        <ContactForm />
      </div>
    </main>
  );
};
