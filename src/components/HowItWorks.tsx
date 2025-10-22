export function HowItWorks() {
  return (
    <section className="mx-auto mt-24 w-[1180px] max-w-full px-4">
      <div className="text-center">
        <h2 className="text-[44px] leading-[1.25] font-bold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-inter)" }}>
          How it works
        </h2>
        <p className="mt-3 text-[18px] leading-[1.6] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>
          Start learning in minutes with three simple steps
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[#EDEDED] p-8">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#E8F1FF] text-[#2378FF] font-bold">1</div>
          <h3 className="mt-6 text-[22px] font-semibold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-inter)" }}>Create your account</h3>
          <p className="mt-3 text-[16px] leading-[1.7] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>
            Sign up using your email or Google account to get started instantly.
          </p>
        </div>

        <div className="rounded-2xl border border-[#EDEDED] p-8">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#FFF1E8] text-[var(--color-accent)] font-bold">2</div>
          <h3 className="mt-6 text-[22px] font-semibold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-inter)" }}>Choose a course</h3>
          <p className="mt-3 text-[16px] leading-[1.7] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>
            Explore curated classes from top universities and instructors.
          </p>
        </div>

        <div className="rounded-2xl border border-[#EDEDED] p-8">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#EAF7F0] text-[#22A060] font-bold">3</div>
          <h3 className="mt-6 text-[22px] font-semibold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-inter)" }}>Learn at your pace</h3>
          <p className="mt-3 text-[16px] leading-[1.7] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>
            Watch, practice, and get certified. Anytime, anywhere.
          </p>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;


