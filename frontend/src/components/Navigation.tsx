"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteSections } from "@/data/portfolio";

export function Navigation({ isAuthor = false }: { isAuthor?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b px-6 transition-colors duration-300 ${
        scrolled || open ? "bg-background border-hairline" : "bg-transparent border-transparent"
      }`}
    >
      <nav aria-label="Main" className="max-w-6xl mx-auto h-16 lg:h-20 flex items-center justify-between gap-6">
        <Link href="/" onClick={() => setOpen(false)} className="shrink-0 font-display text-xl tracking-tight">
          Daniil Komov
        </Link>

        <ul className="hidden lg:flex items-center gap-7">
          {siteSections.map((section) => {
            const active = isActive(section.href);
            return (
              <li key={section.href}>
                <Link
                  href={section.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-sm transition-colors duration-150 hover:text-accent ${
                    active ? "text-foreground underline underline-offset-8 decoration-2 decoration-accent" : "text-muted"
                  }`}
                >
                  {section.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:flex shrink-0 items-center gap-2">
          <Link
            href="/contact"
            aria-current={isActive("/contact") ? "page" : undefined}
            className="inline-flex items-center rounded-md bg-solid px-3.5 py-1.5 text-sm font-medium text-on-solid transition-opacity hover:opacity-90 active:scale-[0.98]"
          >
            Get in touch
          </Link>
          <Link
            href={isAuthor ? "/admin/home" : "/login"}
            className="inline-flex items-center rounded-md border border-hairline px-3.5 py-1.5 text-sm font-medium transition-colors hover:bg-tint active:scale-[0.98]"
          >
            {isAuthor ? "Edit content" : "Author's log in"}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="lg:hidden -mr-2 p-2 text-sm font-medium text-muted hover:text-foreground transition-colors"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="lg:hidden border-t border-hairline bg-background px-6">
          <ul className="max-w-6xl mx-auto py-8 flex flex-col gap-2">
            {siteSections.map((section) => (
              <li key={section.href}>
                <Link
                  href={section.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(section.href) ? "page" : undefined}
                  className="block font-display text-4xl tracking-tight py-2 hover:text-accent transition-colors"
                >
                  {section.label}
                </Link>
              </li>
            ))}
            <li className="flex flex-wrap gap-3 pt-6">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex rounded-md bg-solid px-4 py-2 text-sm font-medium text-on-solid"
              >
                Get in touch
              </Link>
              <Link
                href={isAuthor ? "/admin/home" : "/login"}
                onClick={() => setOpen(false)}
                className="inline-flex rounded-md border border-hairline px-4 py-2 text-sm font-medium"
              >
                {isAuthor ? "Edit content" : "Author's log in"}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
