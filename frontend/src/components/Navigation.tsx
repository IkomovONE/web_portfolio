"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "recommendations", label: "References" },
  { id: "contact", label: "Contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled ? "bg-background border-b border-hairline" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="font-display text-xl text-foreground">
            Daniil Komov
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className="text-sm text-muted hover:text-foreground transition-colors duration-150"
              >
                {section.label}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => scrollToSection("contact")}
              className="px-4 py-2 rounded-md bg-accent-bg text-accent-fg font-medium hover:bg-accent-bg-hover transition-colors duration-150 text-sm active:scale-[0.98]"
            >
              Get in touch
            </button>
          </div>

          <button
            className="lg:hidden p-2 -mr-2 rounded-md text-muted hover:text-foreground transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-hairline animate-fade-in">
            <div className="flex flex-col gap-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className="text-left px-3 py-2.5 text-muted hover:text-foreground transition-colors rounded-md"
                >
                  {section.label}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("contact")}
                className="mt-3 px-4 py-2.5 rounded-md bg-accent-bg text-accent-fg font-medium hover:bg-accent-bg-hover transition-colors duration-150 text-sm"
              >
                Get in touch
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
