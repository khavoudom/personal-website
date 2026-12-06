"use client";

import { useEffect, useState } from "react";

/** A price that drifts every 1.5s, like the original design. Stays still under reduced motion. */
export default function LivePrice({ start }: { start: number }) {
  const [value, setValue] = useState(start);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setValue((v) => Math.max(1, v + (Math.random() - 0.48) * 0.6));
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  return <b className="text-[14px] font-semibold">${value.toFixed(2)}</b>;
}
