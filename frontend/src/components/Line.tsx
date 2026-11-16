import type { ReactNode } from "react";

// Each line of a display heading slides up out of a clipped box. The top and
// bottom padding give tall glyphs and descenders room inside the mask; the
// matching negative margins keep the line spacing unchanged.
export function Line({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <span className="block overflow-hidden pt-[0.14em] -mt-[0.14em] pb-[0.12em] -mb-[0.12em]">
      <span className="block animate-line" style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}
