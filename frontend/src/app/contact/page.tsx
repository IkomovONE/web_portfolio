import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { personalInfo } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Daniil Komov by e-mail, phone, GitHub or LinkedIn.",
};

const contactRows = [
  { label: "E-mail", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  ...(personalInfo.phone ? [{ label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, "")}` }] : []),
  { label: "GitHub", value: "github.com/IkomovONE", href: personalInfo.github },
  { label: "LinkedIn", value: "linkedin.com/in/daniilkomov", href: personalInfo.linkedin },
  { label: "Location", value: personalInfo.location, href: undefined },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        title="Get in touch"
        lede="Open to junior developer and cloud engineer roles, and happy to talk about any of the projects."
      />

      <section className="px-6 pb-24 lg:pb-32">
        <div className="max-w-6xl mx-auto grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center rounded-md bg-solid px-4 py-2 text-sm font-medium text-on-solid transition-opacity hover:opacity-90 active:scale-[0.98]"
            >
              Send an e-mail
            </a>
            <p className="mt-4 text-sm text-subtle">Opens your e-mail app with the address filled in.</p>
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
