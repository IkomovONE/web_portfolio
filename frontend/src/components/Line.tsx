import type { ReactNode } from "react";

// Each line of a display heading slides up out of a clipped box. The padding
// keeps descenders from being cut off by the mask.
export function Line({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <span className="block animate-line" style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}
