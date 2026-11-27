import type { ReactNode } from "react";
import { Line } from "@/components/Line";

interface PageHeaderProps {
  label: string;
  title: string;
  lede?: ReactNode;
  aside?: ReactNode;
}

export function PageHeader({ label, title, lede, aside }: PageHeaderProps) {
  return (
    <header className="px-6 pt-32 pb-16 lg:pt-44 lg:pb-24">
      <div className={`max-w-6xl mx-auto ${aside ? "grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,18rem)] items-end gap-10" : ""}`}>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent animate-fade">{label}</p>
          <h1 className="font-display text-[clamp(4rem,14vw,12rem)] leading-[0.88] tracking-[-0.045em] mt-6">
            <Line>{title}</Line>
          </h1>
          {lede && (
            <p
              className="mt-10 max-w-2xl text-xl lg:text-2xl leading-snug text-muted text-pretty animate-rise"
              style={{ animationDelay: "250ms" }}
            >
              {lede}
            </p>
          )}
        </div>
        {aside}
      </div>
    </header>
  );
}
