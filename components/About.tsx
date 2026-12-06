import { section, wrap } from "./ui";

const stats = [
  "Complete projects, with code on GitHub",
  "Languages: Python, TypeScript, PHP",
  "Databases: PostgreSQL, MySQL, MongoDB",
];

export default function About() {
  return (
    <section id="about" className={section}>
      <div className={`${wrap} flex flex-wrap gap-x-12 gap-y-6 py-[clamp(64px,8vw,96px)]`}>
        <div className="flex-[1_1_240px] font-mono text-[13px] text-accent">01 / About</div>
        <div className="flex-[999_1_560px]">
          <p className="m-0 font-display text-[length:clamp(26px,3vw,38px)] leading-[1.3] tracking-[-.02em]">
            Computer Science student at the <span className="text-accent">University of Cambodia</span> who
            enjoys building web applications that solve real problems.
          </p>
          <p className="mt-7 max-w-[62ch] text-[17px] text-body">
            My work spans full-stack development, from interactive frontends with React and Vue to APIs and
            databases on the backend. I&apos;m drawn to projects where I can own the full stack, make deliberate
            design decisions, and write code that&apos;s both functional and maintainable. Right now I&apos;m
            exploring real-time data systems and developer tooling.
          </p>
          <div className="mt-12 grid grid-cols-3 gap-px overflow-hidden rounded-[16px] border border-rule bg-rule phone:grid-cols-1">
            {stats.map((s) => (
              <div key={s} className="bg-bg p-6">
                <b className="block font-display text-[40px] font-bold leading-[1.2]">3</b>
                <span className="text-[14px] text-mut">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
