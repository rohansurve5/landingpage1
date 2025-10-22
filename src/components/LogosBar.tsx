export function LogosBar() {
  return (
    <section className="mx-auto mt-20 w-[1179.65px] max-w-full px-4">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[251px_1fr] items-center">
        <div>
          <div className="text-[62px] font-bold leading-[1.21] text-[#101131]">400+</div>
          <div className="mt-5 text-[20px] leading-[1.4] text-[var(--color-muted)]">Universities worldwide that partner with us</div>
        </div>
        <div className="grid grid-cols-4 gap-6 opacity-90">
          <img className="h-[60px] object-contain" src="/images/logo-1.svg" alt="logo 1" />
          <img className="h-[60px] object-contain" src="/images/logo-2.svg" alt="logo 2" />
          <img className="h-[60px] object-contain" src="/images/logo-3.svg" alt="logo 3" />
          <img className="h-[60px] object-contain" src="/images/logo-4.svg" alt="logo 4" />
        </div>
      </div>
    </section>
  );
}

export default LogosBar;


