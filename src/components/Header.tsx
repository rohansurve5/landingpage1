export function Header() {
  return (
    <header className="mx-auto mt-6 w-[1180px] max-w-full px-4">
      <div className="flex h-[50px] items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-[38px] w-[38px] rounded-[19px] bg-[var(--color-accent)] grid place-items-center">
            <span className="font-[900] text-[28px] leading-[1.33] text-white" style={{ fontFamily: "var(--font-exo)" }}>E</span>
          </div>
          <span className="font-[700] text-[24px] leading-[1.33] text-[var(--color-dark)]" style={{ fontFamily: "var(--font-exo)" }}>Edushare</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-[15px] font-semibold text-black">
          <a href="#">Home</a>
          <a href="#">Courses</a>
          <a href="#">Contact</a>
          <a href="#">Profile</a>
        </nav>
        <a className="inline-flex h-[50px] w-[125px] items-center justify-center rounded-[12px] bg-[#E8F1FF] text-[#2378FF] text-[16px] font-semibold" href="#">Sign In</a>
      </div>
    </header>
  );
}

export default Header;


