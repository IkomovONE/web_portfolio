import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { readContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Daniil Komov by e-mail, phone, GitHub or LinkedIn.",
};

function displayUrl(value: string) {
  return value.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export default function ContactPage() {
  const { personalInfo } = readContent();
  const contactRows = [
    { label: "E-mail", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    ...(personalInfo.phone
      ? [{ label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, "")}` }]
      : []),
    { label: "GitHub", value: displayUrl(personalInfo.github), href: personalInfo.github },
    { label: "LinkedIn", value: displayUrl(personalInfo.linkedin), href: personalInfo.linkedin },
    { label: "Location", value: personalInfo.location, href: undefined },
  ];

  return (
    <>
      <PageHeader
        label="Contact"
        title="Get in touch"
        lede="Open to junior backend and cloud engineering roles, and happy to talk about any of the projects."
      />

      <section className="px-6 pb-24 lg:pb-32">
        <div className="max-w-6xl mx-auto grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center rounded-md bg-solid px-4 py-2 text-sm font-medium text-on-solid transition-opacity hover:opacity-90 active:scale-[0.98]"
              >
                Send an e-mail
              </a>
              <a
                href="/documents/Daniil-Komov-CV.pdf"
                download="Daniil-Komov-CV.pdf"
                className="inline-flex items-center rounded-md border border-hairline px-4 py-2 text-sm font-medium transition-colors hover:bg-tint active:scale-[0.98]"
              >
                Download CV
              </a>
            </div>
            <p className="mt-4 text-sm text-subtle">Send a message or download a copy of my CV.</p>
          </div>

          <dl className="border-t border-hairline">
            {contactRows.map((row) => (
              <div key={row.label} className="grid md:grid-cols-[9rem_1fr] gap-1 md:gap-10 border-b border-hairline py-6">
                <dt className="text-sm text-subtle pt-1">{row.label}</dt>
                <dd>
                  {row.href ? (
                    <a
                      href={row.href}
                      target={row.href.startsWith("http") ? "_blank" : undefined}
                      rel={row.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="font-display text-2xl lg:text-3xl tracking-tight text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent break-all transition-colors"
                    >
                      {row.value}
                    </a>
                  ) : (
                    <span className="font-display text-2xl lg:text-3xl tracking-tight">{row.value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
