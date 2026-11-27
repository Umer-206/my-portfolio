import { DegreeCard } from "./DegreeCard";
import { SemesterCourses } from "./SemesterCourses";
import { ASSOCIATE_FOCUS_AREAS, ASSOCIATE_SEMESTERS, ASSOCIATE_STATS } from "./associate.data";
import {
  BACHELOR_FOCUS_AREAS,
  BACHELOR_HIGHLIGHTS,
  BACHELOR_SEMESTERS,
  BACHELOR_STATS,
} from "./bachelor.data";

const SECONDARY = [
  {
    period: "2020 – 2021",
    degree: "Intermediate (ICS with Physics)",
    icon: "school",
    institution: "Punjab Group of Colleges",
    body: "Foundational studies in Computer Science and classical Physics. This mathematical and physical grounding proved invaluable for understanding vector spaces and neural network mechanics in later AI development.",
  },
  {
    period: "2018 – 2019",
    degree: "Matriculation (Computer Science)",
    icon: "local_library",
    institution: "Allied School Gulberg",
    body: "Early introduction to structured programming, database concepts, and basic computational logic. The genesis of a structured approach to problem-solving.",
  },
];

export const EducationGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 relative z-10">
      <DegreeCard
        period="2023 – 2025"
        title="BS Gaming & Multimedia"
        institution="Superior University Gold Campus Lahore"
        icon="account_balance"
        cgpa="3.24"
        stats={BACHELOR_STATS}
        description="A programme joining game development, multimedia and computer science: game design, game programming, computer graphics, 3D modeling and animation and interactive audio, backed by operating systems, networks, information security and mathematics, and completed with a two-part final year project."
        focusAreas={BACHELOR_FOCUS_AREAS}
      >
        <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">
          Coursework Highlights
        </h3>
        <p className="font-body text-on-surface-variant mb-8">
          Selected courses from the BS Gaming &amp; Multimedia syllabus.
        </p>
        {/* Flex wrap, so a shorter last row stretches to fill the width. */}
        <ul className="flex flex-wrap gap-4 sm:gap-6">
          {BACHELOR_HIGHLIGHTS.map((course) => (
            <li
              key={course.title}
              className="group/course grow basis-full md:basis-[calc(50%-0.75rem)] xl:basis-[calc(33.333%-1rem)] bg-surface-container-lowest rounded-2xl p-5 sm:p-6 ghost-border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="material-symbols-outlined mb-4 inline-flex rounded-xl bg-surface-container-low p-3 text-2xl text-primary transition-colors group-hover/course:bg-tertiary group-hover/course:text-on-tertiary">
                {course.icon}
              </span>
              <p className="font-label text-[0.6875rem] uppercase tracking-widest text-tertiary mb-2">
                {course.area}
              </p>
              <h4 className="font-headline text-lg font-bold text-on-surface mb-2">
                {course.title}
              </h4>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                {course.topics}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10 pt-10 border-t border-outline-variant/20">
          <SemesterCourses
            subtitle="All courses from the fifth to the eighth semester."
            semesters={BACHELOR_SEMESTERS}
          />
        </div>
      </DegreeCard>

      <DegreeCard
        period="2021 – 2023"
        title="Associate Degree in Computer Science"
        institution="The Superior University, Lahore"
        icon="workspace_premium"
        cgpa="2.65"
        stats={ASSOCIATE_STATS}
        description="An HEC-attested, two-year degree that built my computing foundation: programming from fundamentals to object-oriented and advanced programming, data structures and algorithms, databases, software engineering, web application and game development, closing with a capstone final project. It was my direct pathway into BS Gaming & Multimedia."
        focusAreas={ASSOCIATE_FOCUS_AREAS}
      >
        <SemesterCourses
          subtitle="All courses of the four-semester programme."
          semesters={ASSOCIATE_SEMESTERS}
        />
      </DegreeCard>

      {/* Secondary Education */}
      <div className="md:col-span-12 grid grid-cols-1 sm:grid-cols-2 gap-8">
        {SECONDARY.map((item) => (
          <article
            key={item.degree}
            className="bg-surface-container-low rounded-3xl p-8 ghost-border hover:bg-surface-container transition-colors duration-300"
          >
            <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant mb-3 block">
              {item.period}
            </span>
            <h3 className="font-headline text-xl font-bold text-on-surface mb-2">{item.degree}</h3>
            <p className="font-body text-sm text-primary font-medium flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-[16px]">{item.icon}</span>
              {item.institution}
            </p>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed">{item.body}</p>
          </article>
        ))}
      </div>

      {/* Atmospheric Image */}
      <div className="md:col-span-12 mt-4 rounded-3xl overflow-hidden h-64 md:h-96 xl:h-[32rem] relative ghost-border group">
        <div className="absolute inset-0 bg-surface-tint/10 mix-blend-multiply z-10 pointer-events-none group-hover:bg-transparent transition-colors duration-700" />
        <div
          className="w-full h-full bg-cover bg-center transform group-hover:scale-105 transition-transform duration-[20s] ease-linear"
          style={{ backgroundImage: "url('/Education11.jpg')" }}
        />
      </div>
    </div>
  );
};
