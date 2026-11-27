import { ExperienceHeader } from "../components/experience/ExperienceHeader";
import { ExperienceTimeline } from "../components/experience/ExperienceTimeline";

export const Experience = () => {
  return (
    <main className="flex-grow pt-32 pb-24 page-shell">
      <ExperienceHeader />
      <ExperienceTimeline />
    </main>
  );
};
