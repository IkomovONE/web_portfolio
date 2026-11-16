"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex w-fit items-center rounded-md border border-on-solid/40 px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 hover:bg-on-solid hover:text-solid active:scale-[0.98]"
    >
      {copied ? "Address copied" : "Copy address"}
    </button>
  );
}
