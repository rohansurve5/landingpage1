const testimonials = [
  {
    name: "Aisha Khan",
    role: "Product Manager",
    text:
      "Edushare helped me switch careers. The projects and mentorship were spot on for the Indian job market.",
  },
  {
    name: "Rohit Sharma",
    role: "Data Analyst",
    text:
      "Clear content and practical assignments. The certificate added weight to my profile on day one.",
  },
  {
    name: "Neha Patel",
    role: "UI/UX Designer",
    text:
      "Loved the flexibility. I could learn after work and still keep pace with the cohort.",
  },
];

export function Testimonials() {
  return (
    <section className="mx-auto mt-24 w-[1180px] max-w-full px-4">
      <div className="text-center">
        <h2 className="text-[44px] leading-[1.25] font-bold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-inter)" }}>
          What learners say
        </h2>
        <p className="mt-3 text-[18px] leading-[1.6] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>
          Trusted by professionals across India
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="rounded-2xl border border-[#EDEDED] p-7">
            <blockquote className="text-[16px] leading-[1.7] text-[var(--color-dark)]" style={{ fontFamily: "var(--font-roboto)" }}>
              “{t.text}”
            </blockquote>
            <figcaption className="mt-6">
              <div className="text-[18px] font-semibold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-inter)" }}>{t.name}</div>
              <div className="text-[14px] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>{t.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;


