import { stack } from "@/data/site";
import { section, wrap } from "./ui";

export default function Stack() {
  return (
    <section id="stack" className={section}>
      <div className={`${wrap} flex flex-wrap gap-x-12 gap-y-6 py-[clamp(64px,8vw,96px)]`}>
        <div className="flex-[1_1_240px] font-mono text-[13px] text-accent">02 / Stack</div>
        <div className="grid flex-[999_1_560px] grid-cols-2 gap-x-8 gap-y-10 phone:grid-cols-1">
          {stack.map((g) => (
            <div key={g.title}>
              <div className="border-b border-rule pb-3 font-mono text-[12px] uppercase tracking-[.08em] text-mut">
                {g.title}
                <small className="mt-1 block font-sans text-[13px] normal-case tracking-normal text-[#7E8074]">
                  {g.note}
                </small>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="rounded-[999px] border border-edge px-[14px] py-[7px] text-[14px]">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
