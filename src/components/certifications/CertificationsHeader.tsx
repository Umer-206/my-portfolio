import { DrawUnderline } from "../common/DrawUnderline";

export const CertificationsHeader = () => {
  return (
    <header className="mb-20 text-center">
      <h1 className="font-headline text-5xl md:text-6xl font-bold text-on-surface leading-tight tracking-tight mb-6">
        Credentials &amp; <br />
        <DrawUnderline className="text-primary">Continuous Learning</DrawUnderline>
      </h1>
      <p className="font-body text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
        A curated archive of formal recognitions and technical milestones, reflecting an ongoing
        commitment to mastering modern AI architectures and workflow automation.
      </p>
    </header>
  );
};
