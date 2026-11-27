"use client";

import type { MouseEvent } from "react";
import { useFormStatus } from "react-dom";

export function SubmitButton({
  children,
  pendingLabel = "Saving…",
  variant = "primary",
  confirm,
}: {
  children: React.ReactNode;
  pendingLabel?: string;
  variant?: "primary" | "outline" | "danger";
  confirm?: string;
}) {
  const { pending } = useFormStatus();
  const styles = {
    primary: "bg-solid text-on-solid border-solid hover:opacity-90",
    outline: "border-hairline text-foreground hover:bg-tint",
    danger: "border-hairline text-accent hover:bg-tint",
  };

  const check = (event: MouseEvent<HTMLButtonElement>) => {
    if (confirm && !window.confirm(confirm)) event.preventDefault();
  };

  return (
    <button
      type="submit"
      disabled={pending}
      onClick={check}
      className={`inline-flex w-fit items-center justify-center rounded-md border px-4 py-2 text-sm font-medium transition-colors disabled:cursor-wait disabled:opacity-60 ${styles[variant]}`}
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
