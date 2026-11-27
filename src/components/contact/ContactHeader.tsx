import { DrawUnderline } from "../common/DrawUnderline";

export const ContactHeader = () => {
  return (
    <header className="mb-12 text-center lg:mb-0 lg:text-left">
      <h1 className="font-headline text-5xl md:text-6xl font-bold mb-6 text-on-surface leading-tight tracking-tight">
        Get in <DrawUnderline className="text-primary">Touch</DrawUnderline>
      </h1>
      <p className="font-body text-lg text-on-surface-variant leading-relaxed font-light">
        Have a project, a role or a question? Send me a message.
      </p>
    </header>
  );
};
