import LivePrice from "./LivePrice";
import { tagDown, tagUp } from "./ui";

function Bar({ title }: { title: string }) {
  const light = "size-[9px] rounded-full bg-edge";
  return (
    <div className="flex items-center gap-[6px] border-b border-rule px-[14px] py-[11px]">
      <i className={light}></i>
      <i className={light}></i>
      <i className={light}></i>
      <span className="ml-2 overflow-hidden text-ellipsis whitespace-nowrap font-mono text-[11px] text-mut">
        {title}
      </span>
    </div>
  );
}

const body = "flex flex-1 flex-col gap-[14px] p-5 text-[13px]";
const row = "flex items-center justify-between gap-[10px]";
const tile = "grid gap-[2px] rounded-[10px] bg-well p-[10px]";
const tileLabel = "font-mono text-[11px] text-mut";

export function TradeScreen() {
  return (
    <>
      <Bar title="trading-journal · dashboard" />
      <div className={body}>
        <div className={row}>
          <div>
            <div className={tileLabel}>PORTFOLIO · LIVE</div>
            <div className="font-display text-[26px] font-bold tracking-[-.02em]">$24,180.50</div>
          </div>
          <span className={`${tagUp} font-mono`}>
            <span className="motion-safe:animate-live">●</span> +2.4% today
          </span>
        </div>
        <svg className="block h-[140px] w-full" viewBox="0 0 400 140" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#C8F25A" stopOpacity=".22" />
              <stop offset="1" stopColor="#C8F25A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="0" y1="46" x2="400" y2="46" stroke="#24261F" />
          <line x1="0" y1="86" x2="400" y2="86" stroke="#24261F" />
          <line x1="0" y1="126" x2="400" y2="126" stroke="#3A3C33" />
          <path
            d="M0 116 L40 100 L80 108 L120 82 L160 90 L200 62 L240 74 L280 44 L320 56 L360 28 L400 34 L400 140 L0 140Z"
            fill="url(#g1)"
          />
          <polyline
            fill="none"
            stroke="#C8F25A"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
            points="0,116 40,100 80,108 120,82 160,90 200,62 240,74 280,44 320,56 360,28 400,34"
          />
        </svg>
        <div className="grid grid-cols-3 gap-2">
          <div className={tile}>
            <span className={tileLabel}>AAPL</span>
            <LivePrice start={231.4} />
            <span className={`${tagUp} justify-self-start`}>+1.2%</span>
          </div>
          <div className={tile}>
            <span className={tileLabel}>TSLA</span>
            <LivePrice start={248.1} />
            <span className={`${tagDown} justify-self-start`}>−0.8%</span>
          </div>
          <div className={tile}>
            <span className={tileLabel}>WIN RATE</span>
            <b className="text-[14px] font-semibold">62%</b>
            <span className="text-[11px] text-mut">last 50 trades</span>
          </div>
        </div>
      </div>
    </>
  );
}

const productImg = "relative grid aspect-[3/4] rounded-[10px] bg-[#1E2019] pb-[16%] [place-items:end_center]";
const productName = "text-[12px] font-semibold";

export function ShopScreen() {
  return (
    <>
      <Bar title="glamour · shop" />
      <div className={body}>
        <div className={row}>
          <b className="text-[14px]">New arrivals</b>
          <span className="flex items-center gap-2 text-[12px]">
            <i className="size-4 rounded-full bg-[linear-gradient(135deg,#F3D36B,#B8871F)]"></i>
            <span>
              <b>Gold</b> <span className="text-mut">· 320 pts to Platinum</span>
            </span>
          </span>
        </div>
        <div className="grid grid-cols-3 gap-[10px]">
          <div className="grid gap-[6px]">
            <div className={productImg}>
              <div className="relative h-[45%] w-[30%] rounded-[8px_8px_6px_6px] bg-[#E8A9B2] before:absolute before:inset-x-[25%] before:top-[-16%] before:h-[16%] before:rounded-[3px_3px_0_0] before:bg-ink before:content-['']"></div>
            </div>
            <b className={productName}>Rose serum</b>
            <span className="text-mut">$24.00</span>
          </div>
          <div className="grid gap-[6px]">
            <div className={`${productImg} [outline:1px_solid_var(--color-accent)]`}>
              <div className="relative h-[28%] w-[46%] rounded-[8px] bg-[#B9D9C3] before:absolute before:inset-x-[-4%] before:top-[-26%] before:h-[26%] before:rounded-[4px] before:bg-ink before:content-['']"></div>
            </div>
            <b className={productName}>Green cream</b>
            <span className="text-mut">$18.50</span>
          </div>
          <div className="grid gap-[6px]">
            <div className={productImg}>
              <div className="h-[52%] w-[22%] rounded-[10px_10px_4px_4px] bg-[#EBCB97]"></div>
            </div>
            <b className={productName}>Sun lotion</b>
            <span className="text-mut">$15.00</span>
          </div>
        </div>
        <div className="grid gap-2 rounded-[12px] border border-edge p-3">
          <div className="justify-self-end rounded-[12px_12px_4px_12px] bg-well px-3 py-[7px] text-ink">
            What&apos;s good for dry skin?
          </div>
          <div className="leading-[1.5] text-body">
            <b className="font-mono text-[12px] font-medium text-accent">AI advisor ›</b> Try the Green cream.
            It&apos;s rich and gentle, and it suits dry skin well.
          </div>
        </div>
      </div>
    </>
  );
}

const logLine = "overflow-hidden text-ellipsis whitespace-nowrap";
const verb = "text-accent";
const result = "not-italic text-ink";

export function HotelScreen() {
  return (
    <>
      <Bar title="e-shelter · bookings" />
      <div className={body}>
        <div className="grid grid-cols-[96px_minmax(0,1fr)] items-center gap-3 rounded-[12px] bg-well p-[10px]">
          <div className="relative h-[72px] overflow-hidden rounded-[8px] bg-[linear-gradient(180deg,#2B3A4A_0_52%,#3A3428_52%)] before:absolute before:inset-x-3 before:bottom-[9px] before:h-[18px] before:rounded-[5px] before:bg-[#D9D6C8] before:shadow-[0_-8px_0_-3px_#8E7A57] before:content-[''] after:absolute after:right-3 after:top-[9px] after:h-5 after:w-[22px] after:rounded-[3px] after:bg-[#F3E3A2] after:opacity-80 after:content-['']"></div>
          <div>
            <b className="text-[14px]">Deluxe double room</b>
            <div className="text-mut">12 – 15 Mar · 3 nights · 2 guests</div>
            <div className={`${row} mt-[6px]`}>
              <b>$204</b>
              <span className={`${tagUp} font-mono`}>confirmed</span>
            </div>
          </div>
        </div>
        <div className="border-t border-rule pt-3 font-mono text-[12px] leading-[2] text-mut">
          <div className={logLine}>
            <span className={verb}>POST</span> /api/reservations <em className={result}>201 created</em>
          </div>
          <div className={logLine}>
            <span className={verb}>QUEUE</span> SendBookingConfirmation <em className={result}>done</em>
          </div>
          <div className={logLine}>
            <span className={verb}>MAIL</span> guest@example.com <em className={result}>sent</em>
          </div>
          <div className={logLine}>
            <span className={verb}>AUTH</span> role:manager → rooms.update <em className={result}>ok</em>
          </div>
          <div className={logLine}>
            <span className={verb}>AUTH</span> role:guest → rooms.update{" "}
            <em className="not-italic text-down">403 denied</em>
          </div>
        </div>
      </div>
    </>
  );
}
