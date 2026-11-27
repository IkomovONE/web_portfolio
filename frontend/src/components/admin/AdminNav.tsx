"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin/home", label: "Home and contact" },
  { href: "/admin/about", label: "About" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/references", label: "References" },
  { href: "/admin/blog", label: "Blog" },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Editing sections" className="border-y border-hairline">
      <ul className="flex gap-6 overflow-x-auto py-4">
        {links.map((link) => (
          <li key={link.href} className="shrink-0">
            <Link
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`text-sm ${pathname === link.href ? "text-accent" : "text-muted hover:text-foreground"}`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
