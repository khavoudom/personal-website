import { EMAIL, GITHUB, LINKEDIN } from "@/data/site";
import CopyEmail from "./CopyEmail";
import { lead, section, wrap } from "./ui";

const socials = [
  { href: `mailto:${EMAIL}`, label: "Email", text: "Send a message", arrow: "→" },
  { href: LINKEDIN, label: "LinkedIn", text: "Oudom Khav", arrow: "↗" },
  { href: GITHUB, label: "GitHub", text: "github.com/khavoudom", arrow: "↗" },
];

const strong = "font-medium [overflow-wrap:anywhere]";

export default function Contact() {
  return (
    <section id="contact" className={section}>
      <div className={`${wrap} pt-[clamp(80px,10vw,120px)] pb-16`}>
        <div className="mb-6 font-mono text-[13px] text-accent">04 / Contact</div>
        <h2 className="text-[length:clamp(44px,7vw,104px)] leading-[.95] tracking-[-.045em]">
          Have a project?
          <br />
          <span className="text-accent">Let&apos;s build it.</span>
        </h2>
        <p className={`${lead} mt-7`}>
          Whether it&apos;s a role, a freelance idea or just a question about my work, email is the quickest way
          to reach me.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-[14px]">
          <a
            href={`mailto:${EMAIL}`}
            className="border-b-2 border-accent pb-[6px] font-display text-[length:clamp(20px,2.4vw,32px)] [overflow-wrap:anywhere]"
          >
            {EMAIL}
          </a>
          <CopyEmail email={EMAIL} />
        </div>
        <div className="mt-12 grid grid-cols-3 gap-3 tablet:grid-cols-1">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="flex items-center justify-between gap-3 rounded-[16px] border border-rule bg-card px-5 py-[18px] hover:border-accent"
            >
              <div>
                <small className="block font-mono text-[12px] text-mut">{s.label}</small>
                <span className={strong}>{s.text}</span>
              </div>
              <span className={strong} aria-hidden="true">
                {s.arrow}
              </span>
            </a>
          ))}
        </div>
        <div className="mt-20 flex flex-wrap justify-between gap-4 border-t border-rule pt-6 font-mono text-[13px] text-mut">
          <span>Designed &amp; built by Khav Oudom © 2026</span>
          <a href="#top" className="text-mut">
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
}
