export function Hero() {
  return (
    <section className="mx-auto mt-6 w-[1180px] max-w-full px-4 grid grid-cols-1 md:grid-cols-2 gap-10">
      <div className="pt-10">
        <h1 className="text-[60px] leading-[1.2] font-bold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-inter)" }}>
          Discover best classes for the best  learning
        </h1>
        <p className="mt-6 text-[20px] leading-[1.6] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>
          We designed Connections Academy to give students all across the nation a tuition-free online public school that lets them learn.
        </p>
        <p className="mt-5 text-[18px] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>
          Not sure when to start? Learn more
        </p>
        <div className="mt-9">
          <a className="inline-flex h-[62px] w-[200px] items-center justify-center rounded-[16px] bg-[var(--color-accent)] text-[#FEF4F1] text-[18px] font-semibold" href="#">
            Get Started
          </a>
        </div>
      </div>
      <div className="relative min-h-[560px]">
        <div className="absolute right-0 top-0 h-[560px] w-[480px] bg-[#E3EFFF]" />
        <div className="absolute right-7 top-0 h-[560px] w-[452px]" />
      </div>
    </section>
  );
}

export default Hero;


