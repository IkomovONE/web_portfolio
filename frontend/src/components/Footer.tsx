"use client";

import { useSyncExternalStore } from "react";
import { personalInfo } from "@/data/portfolio";

// Evaluated once at module load. React requires getServerSnapshot to return a
// cached value, otherwise it loops forever during prerendering.
const SERVER_YEAR = new Date().getFullYear();

export function Footer() {
  // The year differs between a prerendered server snapshot and the client,
  // so read it through useSyncExternalStore rather than updating state in
  // an effect - that would cause a cascading re-render on every load.
  const currentYear = useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => SERVER_YEAR,
  );

  return (
    <footer className="border-t border-hairline py-10 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:justify-between gap-6">
          <div>
            <p className="font-display text-lg">Daniil Komov</p>
            <p className="text-sm text-muted mt-1">Backend and cloud engineer, based in Vantaa, Finland</p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              Email
            </a>
          </div>

          <p className="text-sm text-subtle">
            &copy; {currentYear} Daniil Komov
          </p>
        </div>
      </div>
    </footer>
  );
}
