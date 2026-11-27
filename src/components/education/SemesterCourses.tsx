interface Props {
  subtitle: string;
  semesters: { name: string; courses: string[] }[];
}

/** One box per semester, listing its courses. */
export const SemesterCourses = ({ subtitle, semesters }: Props) => (
  <>
    <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">
      Semester-wise Courses
    </h3>
    <p className="font-body text-on-surface-variant mb-8">{subtitle}</p>
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
      {semesters.map((semester) => (
        <section
          key={semester.name}
          className="bg-surface-container-lowest rounded-2xl p-5 sm:p-6 ghost-border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <h4 className="font-label text-xs font-semibold uppercase tracking-widest text-tertiary mb-4">
            {semester.name}
          </h4>
          <ul className="space-y-3">
            {semester.courses.map((course) => (
              <li
                key={course}
                className="flex gap-2 font-body text-sm text-on-surface leading-relaxed"
              >
                <span className="material-symbols-outlined shrink-0 text-lg text-primary">
                  check_circle
                </span>
                {course}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </>
);
