import { GITHUB, projects } from "@/data/site";
import { HotelScreen, ShopScreen, TradeScreen } from "./Screens";
import { section, wrap } from "./ui";

const screens = { trade: TradeScreen, shop: ShopScreen, hotel: HotelScreen };

export default function Projects() {
  return (
    <section id="projects" className={section}>
      <div className={`${wrap} py-[clamp(64px,8vw,96px)]`}>
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-4 font-mono text-[13px] text-accent">03 / Selected work</div>
            <h2 className="text-[length:clamp(40px,5vw,64px)] leading-none tracking-[-.03em]">
              Things I&apos;ve built
            </h2>
          </div>
          <a href={GITHUB} className="font-mono text-[13px] text-mut">
            All repositories ↗
          </a>
        </div>
        <div className="flex flex-col gap-6">
          {projects.map((p) => {
            const Screen = screens[p.screen];
            return (
              <article
                key={p.n}
                className="flex flex-wrap gap-x-10 gap-y-8 rounded-[24px] border border-rule bg-card p-[clamp(20px,3vw,32px)]"
              >
                <div className="flex flex-[999_1_400px] flex-col gap-4">
                  <div className="font-mono text-[12px] text-mut">
                    P—{p.n} · {p.role}
                  </div>
                  <h3 className="text-[length:clamp(32px,3.4vw,40px)] leading-none tracking-[-.03em]">{p.name}</h3>
                  <p className="m-0 text-body">{p.what}</p>
                  <ul className="m-0 grid list-none gap-2 p-0 text-[15px]">
                    {p.does.map((d) => (
                      <li
                        key={d}
                        className="flex items-baseline gap-[10px] before:flex-none before:font-mono before:text-[13px] before:text-accent before:content-['→']"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-x-[10px] gap-y-1 font-mono text-[12px] text-mut">
                    {p.tech.map((t, i) => (
                      <span
                        key={t}
                        className={i > 0 ? "before:mr-[10px] before:text-edge before:content-['·']" : undefined}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a href={p.url} className="mt-auto self-start border-b border-accent py-[10px] font-medium">
                    View on GitHub ↗
                  </a>
                </div>
                <div
                  className="flex min-h-[300px] flex-[1_1_400px] flex-col overflow-hidden rounded-[16px] border border-rule bg-bg phone:min-h-0"
                  aria-hidden="true"
                >
                  <Screen />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
