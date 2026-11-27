import { DrawUnderline } from "../common/DrawUnderline";

export const SkillsHeader = () => {
  return (
    <header className="mb-20 text-center">
      <h1 className="font-headline text-5xl md:text-6xl font-bold text-on-surface leading-tight tracking-tight mb-6">
        Technical <DrawUnderline className="text-primary">Expertise</DrawUnderline>
      </h1>
      <p className="font-body text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
        A curated taxonomy of my technical proficiencies, spanning machine learning frameworks,
        orchestration agents, and foundational development languages.
      </p>
    </header>
  );
};
