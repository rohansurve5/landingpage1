export function Footer() {
  return (
    <footer className="mx-auto mt-28 w-[1180px] max-w-full px-4">
      <div className="grid grid-cols-1 gap-10 border-t border-[#EDEDED] pt-10 md:grid-cols-[1fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-[38px] w-[38px] place-items-center rounded-[19px] bg-[var(--color-accent)]">
              <span className="text-[28px] font-[900] leading-[1.33] text-white" style={{ fontFamily: "var(--font-exo)" }}>E</span>
            </div>
            <span className="text-[22px] font-[700] text-[var(--color-dark)]" style={{ fontFamily: "var(--font-exo)" }}>Edushare</span>
          </div>
          <p className="mt-4 max-w-[320px] text-[15px] leading-[1.7] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>
            Transform your life through education. Learn skills that matter in India.
          </p>
        </div>

        <div>
          <div className="text-[16px] font-semibold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-inter)" }}>Product</div>
          <ul className="mt-4 space-y-3 text-[15px] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>
            <li><a href="#">Courses</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Certificates</a></li>
          </ul>
        </div>

        <div>
          <div className="text-[16px] font-semibold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-inter)" }}>Company</div>
          <ul className="mt-4 space-y-3 text-[15px] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>
            <li><a href="#">About</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <div>
          <div className="text-[16px] font-semibold text-[var(--color-dark)]" style={{ fontFamily: "var(--font-inter)" }}>Support</div>
          <ul className="mt-4 space-y-3 text-[15px] text-[var(--color-muted)]" style={{ fontFamily: "var(--font-roboto)" }}>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Terms</a></li>
            <li><a href="#">Privacy</a></li>
          </ul>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#EDEDED] py-6 text-[14px] text-[var(--color-muted)] md:flex-row" style={{ fontFamily: "var(--font-roboto)" }}>
        <div>© {new Date().getFullYear()} Edushare. All rights reserved.</div>
        <div className="flex items-center gap-6">
          <a href="#">LinkedIn</a>
          <a href="#">Twitter</a>
          <a href="#">YouTube</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;


