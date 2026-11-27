import { SkillsHeader } from "../components/skills/SkillsHeader";
import { SkillsGrid } from "../components/skills/SkillsGrid";

export const Skills = () => {
  return (
    <main className="flex-grow pt-32 pb-24 page-shell">
      <SkillsHeader />
      <SkillsGrid />
    </main>
  );
};
