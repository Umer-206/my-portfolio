import { EducationHeader } from "../components/education/EducationHeader";
import { EducationGrid } from "../components/education/EducationGrid";

export const Education = () => {
  return (
    <main className="flex-grow pt-32 pb-24 page-shell">
      <EducationHeader />
      <EducationGrid />
    </main>
  );
};
