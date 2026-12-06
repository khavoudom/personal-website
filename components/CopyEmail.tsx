"use client";

import { useEffect, useRef, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy email");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied ✓");
    } catch {
      setLabel("Select it to copy");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setLabel("Copy email"), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="min-h-10 cursor-pointer rounded-[999px] border border-edge bg-transparent px-4 font-mono text-[13px] font-medium leading-normal text-mut hover:border-accent hover:text-accent"
    >
      {label}
    </button>
  );
}
