export function CTA() {
  return (
    <section className="mx-auto mt-24 w-[1180px] max-w-full px-4">
      <div className="relative overflow-hidden rounded-3xl bg-[#101130] p-10 text-white">
        <div className="relative z-10 grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <h3 className="text-[34px] leading-[1.25] font-bold" style={{ fontFamily: "var(--font-inter)" }}>
              Ready to start learning?
            </h3>
            <p className="mt-3 text-[18px] leading-[1.6] opacity-80" style={{ fontFamily: "var(--font-roboto)" }}>
              Join thousands of learners upgrading their careers with Edushare.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex h-[56px] items-center justify-center rounded-[14px] bg-[var(--color-accent)] px-6 text-[18px] font-semibold text-[#FEF4F1]"
          >
            Get Started
          </a>
        </div>

        <div className="pointer-events-none absolute -right-10 -top-10 h-[220px] w-[220px] rounded-full bg-[#2378FF]/20 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 h-[260px] w-[260px] rounded-full bg-[#F77E53]/20 blur-2xl" />
      </div>
    </section>
  );
}

export default CTA;


