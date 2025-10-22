type Course = {
  title: string;
  price: string; // Indian currency string e.g., ₹4,999
  level: string;
  hours: string;
};

const courses: Course[] = [
  { title: "Full-Stack Web Development", price: "₹14,999", level: "Beginner", hours: "48 hrs" },
  { title: "Data Science with Python", price: "₹19,999", level: "Intermediate", hours: "60 hrs" },
  { title: "UI/UX Design Mastery", price: "₹12,499", level: "Beginner", hours: "36 hrs" },
];

export function Courses() {
  return (
    <section className="mx-auto mt-24 w-[1180px] max-w-full px-4">
      <div className="text-center">
        <h2 className="text-[44px] leading-[1.25] font-bold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-inter)" }}>
          Popular courses
        </h2>
        <p className="mt-3 text-[18px] leading-[1.6] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>
          High-impact programs with transparent Indian pricing
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {courses.map((c) => (
          <article key={c.title} className="rounded-2xl border border-[#EDEDED] overflow-hidden">
            <div className="h-[160px] bg-[#E3EFFF]" />
            <div className="p-6">
              <h3 className="text-[20px] font-semibold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-inter)" }}>{c.title}</h3>
              <div className="mt-3 flex items-center gap-3 text-[14px] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>
                <span className="rounded-md bg-[#F5F7FA] px-2 py-1">{c.level}</span>
                <span className="rounded-md bg-[#F5F7FA] px-2 py-1">{c.hours}</span>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div className="text-[22px] font-bold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-inter)" }}>{c.price}</div>
                <a href="#" className="inline-flex h-[46px] items-center justify-center rounded-[12px] bg-[var(--color-primary)] px-4 text-white font-semibold">
                  Enrol now
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Courses;


