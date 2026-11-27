import Image from "next/image";
import Link from "next/link";
import { CopyEmail } from "@/components/CopyEmail";
import { Line } from "@/components/Line";
import { LocalTime } from "@/components/LocalTime";
import { siteSections } from "@/data/portfolio";
import { readContent } from "@/lib/db";

export default function Home() {
  const { personalInfo, nowItems } = readContent();
  const nameParts = personalInfo.name.trim().split(/\s+/);
  const firstName = nameParts.shift() || personalInfo.name;
  const lastName = nameParts.join(" ");

  return (
    <>
      <section className="min-h-[92svh] flex flex-col justify-between px-6 pt-32 pb-12 lg:pt-36">
        <div className="max-w-6xl mx-auto w-full flex items-center justify-between text-sm text-muted animate-fade">
          <span>{personalInfo.title}</span>
          <span className="tabular-nums">
            <LocalTime />
          </span>
        </div>

        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,18rem)] items-end gap-10 mt-12">
          <h1 className="font-display text-[clamp(4.5rem,24vw,15rem)] leading-[0.86] tracking-[-0.045em]">
            <Line>{firstName}</Line>
            <Line delay={120}>
              <span className="italic text-accent">{lastName}</span>
            </Line>
          </h1>
          <div className="relative w-36 sm:w-40 lg:w-full aspect-square rounded-full overflow-hidden bg-surface justify-self-end lg:justify-self-center -translate-y-8 lg:-translate-y-16 lg:-translate-x-5 animate-fade">
            <Image
              src={personalInfo.avatar}
              alt={personalInfo.name}
              fill
              priority
              sizes="(min-width: 1024px) 18rem, 10rem"
              className="object-contain scale-105"
            />
          </div>
        </div>

        <div
          className="max-w-6xl mx-auto w-full grid gap-8 md:grid-cols-[1fr_auto] md:items-end mt-8 animate-rise"
          style={{ animationDelay: "300ms" }}
        >
          <p className="max-w-xl text-xl lg:text-2xl leading-snug text-pretty">{personalInfo.tagline}</p>
          <p className="text-sm text-muted md:text-right">Open to junior backend and cloud engineering roles.</p>
        </div>
      </section>

      <section className="px-6 pb-24 lg:pb-32">
        <nav aria-label="Sections" className="max-w-6xl mx-auto border-b border-hairline">
          {siteSections.map((section, index) => (
            <Link
              key={section.href}
              href={section.href}
              className="group grid grid-cols-[2.5rem_1fr] md:grid-cols-[4rem_1fr_minmax(0,20rem)] items-baseline gap-x-4 md:gap-x-10 border-t border-hairline py-7 md:py-10 transition-colors duration-300 hover:bg-surface"
            >
              <span className="text-sm tabular-nums text-subtle pt-2">{String(index + 1).padStart(2, "0")}</span>
              <span className="font-display text-[clamp(3rem,9vw,8rem)] leading-none tracking-[-0.035em] transition-all duration-500 group-hover:translate-x-4 group-hover:text-accent">
                {section.label}
              </span>
              <span className="hidden md:block text-muted leading-snug pb-3">{section.note}</span>
            </Link>
          ))}
        </nav>
      </section>

      <section className="px-6 py-24 lg:py-32 bg-surface">
        <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-[1fr_2fr]">
          <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-accent">Now</h2>
          <dl className="space-y-10">
            {nowItems.map((item) => (
              <div key={item.label}>
                <dt className="text-sm text-subtle">{item.label}</dt>
                <dd className="font-display text-3xl lg:text-4xl leading-tight tracking-tight mt-2 text-pretty">
                  {item.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-solid text-on-solid px-6 py-24 lg:py-40">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-[clamp(4rem,12vw,11rem)] leading-[0.9] tracking-[-0.04em]">
            Let&rsquo;s talk.
          </h2>
          <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <a
              href={`mailto:${personalInfo.email}`}
              className="font-display text-2xl md:text-4xl underline underline-offset-8 decoration-2 break-all hover:opacity-80 transition-opacity"
            >
              {personalInfo.email}
            </a>
            <CopyEmail email={personalInfo.email} />
          </div>
        </div>
      </section>
    </>
  );
}
