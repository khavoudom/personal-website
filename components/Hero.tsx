import { GITHUB } from "@/data/site";
import { dot, lead, pillLime, pillLine, wrap } from "./ui";

export default function Hero() {
  return (
    <section
      id="top"
      className={`${wrap} relative overflow-hidden pt-[clamp(56px,9vw,120px)] pb-[clamp(56px,7vw,96px)]`}
    >
      <div
        className="pointer-events-none absolute right-6 top-[30px] select-none font-khmer text-[length:clamp(140px,24vw,300px)] font-bold leading-none text-[#16180F] phone:right-[-10px] phone:top-[10px]"
        aria-hidden="true"
      >
        ខាវ
      </div>
      <div className="relative flex flex-wrap items-end gap-x-16 gap-y-12">
        <div className="flex-[999_1_520px]">
          <p className="mb-7 flex items-center gap-[10px] font-mono text-[13px] text-mut">
            <span className={`${dot} motion-safe:animate-live`}></span>CS student · Software developer · Cambodia
          </p>
          <h1 className="text-[length:clamp(56px,9vw,128px)] leading-[.92] tracking-[-.045em]">
            Khav Oudom
          </h1>
          <p className={`${lead} mt-8`}>
            I build complete websites and web apps: the <b className="font-medium text-ink">screens people use</b>,
            built with React and Vue, and the <b className="font-medium text-ink">system behind them</b> that stores
            data and keeps everything running.
          </p>
          <div className="mt-11 flex flex-wrap gap-[14px]">
            <a href="#projects" className={pillLime}>
              View selected work
            </a>
            <a href={GITHUB} className={pillLine}>
              GitHub ↗
            </a>
          </div>
        </div>
        <div className="flex max-w-[340px] flex-[1_1_280px] flex-col gap-3 phone:max-w-none">
          <figure className="relative m-0 aspect-[4/5] overflow-hidden rounded-[20px] border border-rule bg-well">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/oudom.jpg"
              alt="Portrait of Khav Oudom"
              width={460}
              height={460}
              className="h-full w-full object-cover object-[50%_22%]"
            />
            <figcaption className="absolute bottom-3 left-3 flex items-center gap-2 rounded-[999px] border border-edge bg-[#0D0E0BCC] px-3 py-[6px] text-[12px] text-ink backdrop-blur-[8px]">
              <span className={dot}></span>Khav Oudom
            </figcaption>
          </figure>
          <div className="rounded-[16px] border border-rule px-[18px] py-4 font-mono text-[12px] leading-[1.7] text-mut">
            <div className="text-accent">{"// currently exploring"}</div>
            <div className="text-ink">real-time data systems</div>
            <div className="text-ink">developer tooling</div>
          </div>
        </div>
      </div>
    </section>
  );
}
