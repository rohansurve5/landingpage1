export function Features() {
  return (
    <section className="mx-auto mt-24 w[1180px] max-w-full px-4">
      <div className="mx-auto w-[1180px] max-w-full">
        <div className="text-center">
          <h2 className="text-[44px] leading-[1.25] font-bold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-inter)" }}>
            Why choose Edushare
          </h2>
          <p className="mt-3 text-[18px] leading-[1.6] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>
            Powerful features designed for Indian learners and teams
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Top instructors",
              desc: "Learn from subject experts and university faculty.",
              bg: "#E8F1FF",
              color: "#2378FF",
            },
            {
              title: "Industry projects",
              desc: "Hands-on assignments to build a job-ready portfolio.",
              bg: "#FFF1E8",
              color: "#F77E53",
            },
            {
              title: "Certificates",
              desc: "Shareable certificates aligned with Indian industry.",
              bg: "#EAF7F0",
              color: "#22A060",
            },
            {
              title: "Flexible learning",
              desc: "Self-paced with deadlines that suit your schedule.",
              bg: "#F0EEFE",
              color: "#6E59C3",
            },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-[#EDEDED] p-7">
              <div className="grid h-12 w-12 place-items-center rounded-xl" style={{ backgroundColor: f.bg, color: f.color }}>
                ★
              </div>
              <h3 className="mt-5 text-[20px] font-semibold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-inter)" }}>{f.title}</h3>
              <p className="mt-2 text-[16px] leading-[1.7] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;


