import { ContactForm } from "../components/contact/ContactForm";
import { ContactHeader } from "../components/contact/ContactHeader";

export const Contact = () => {
  return (
    <main className="flex-grow pt-32 pb-24 page-shell grid content-center items-center gap-x-16 lg:grid-cols-2">
      <ContactHeader />
      <ContactForm />
    </main>
  );
};
