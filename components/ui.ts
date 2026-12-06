/** Class strings shared by several components. */

export const wrap =
  "mx-auto max-w-[1240px] pl-[max(32px,env(safe-area-inset-left))] pr-[max(32px,env(safe-area-inset-right))] phone:pl-[max(18px,env(safe-area-inset-left))] phone:pr-[max(18px,env(safe-area-inset-right))]";

const pill =
  "inline-flex items-center justify-center gap-2 rounded-[999px] px-6 py-[14px] min-h-12";

export const pillLime = `${pill} bg-accent font-semibold text-bg hover:text-bg hover:brightness-[1.08]`;

export const pillLine = `${pill} border border-edge font-medium`;

export const dot =
  "inline-block size-2 flex-none rounded-full bg-accent shadow-[0_0_0_4px_#C8F25A22]";

export const lead =
  "max-w-[620px] text-[length:clamp(18px,1.8vw,21px)] leading-[1.5] text-body";

export const section = "border-t border-rule";

export const tag = "whitespace-nowrap rounded-[999px] px-[9px] py-[3px] text-[11px]";
export const tagUp = `${tag} bg-[#C8F25A1A] text-accent`;
export const tagDown = `${tag} bg-[#FF6B5E1A] text-down`;
