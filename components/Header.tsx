import { wrap } from "./ui";

const navLink = "py-[10px] text-mut hover:text-accent phone:hidden";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-rule bg-[#0D0E0BEE] backdrop-blur-[10px]">
      <nav
        className={`${wrap} flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-[14px]`}
        aria-label="Main"
      >
        <a href="#top" className="font-display text-[20px] font-bold tracking-[-.02em]">
          k.oudom<span className="text-accent">_</span>
        </a>
        <div className="flex flex-wrap items-center gap-x-[22px] gap-y-1 font-mono text-[13px]">
          <a href="#about" className={navLink}>01 About</a>
          <a href="#stack" className={navLink}>02 Stack</a>
          <a href="#projects" className={navLink}>03 Work</a>
          <a href="#contact" className={navLink}>04 Contact</a>
          <a
            href="#contact"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[999px] bg-accent px-[18px] py-[10px] font-medium text-bg hover:text-bg hover:brightness-[1.08]"
          >
            Let&apos;s talk →
          </a>
        </div>
      </nav>
    </header>
  );
}
