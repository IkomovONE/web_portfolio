"use client";

import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { personalInfo } from "@/data/portfolio";

const fieldStyles =
  "w-full px-3.5 py-2.5 rounded-md border border-hairline bg-background text-foreground placeholder-subtle focus:border-accent transition-colors duration-150";

export function Contact() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  // There is no backend behind this form, so it does not pretend to deliver
  // anything. It opens the visitor's mail client with the message composed.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Portfolio enquiry from ${formData.name}`;
    const body = `${formData.message}\n\nFrom: ${formData.name}\nEmail: ${formData.email}`;
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" ref={ref} className="py-20 lg:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Contact"
          title="Get in touch"
          description="Open to junior developer and cloud engineer roles, and happy to talk about any of the projects above."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div className={inView ? "animate-rise" : "opacity-0"}>
            <dl className="border-t border-hairline">
              <div className="border-b border-hairline py-5">
                <dt className="text-xs font-medium uppercase tracking-[0.2em] text-subtle">Email</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-accent hover:underline underline-offset-4 transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </dd>
              </div>
              <div className="border-b border-hairline py-5">
                <dt className="text-xs font-medium uppercase tracking-[0.2em] text-subtle">GitHub</dt>
                <dd className="mt-2">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline underline-offset-4 transition-colors"
                  >
                    github.com/IkomovONE
                  </a>
                </dd>
              </div>
              <div className="border-b border-hairline py-5">
                <dt className="text-xs font-medium uppercase tracking-[0.2em] text-subtle">LinkedIn</dt>
                <dd className="mt-2">
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline underline-offset-4 transition-colors"
                  >
                    linkedin.com/in/daniilkomov
                  </a>
                </dd>
              </div>
              <div className="border-b border-hairline py-5">
                <dt className="text-xs font-medium uppercase tracking-[0.2em] text-subtle">Location</dt>
                <dd className="mt-2 text-muted">{personalInfo.location}</dd>
              </div>
            </dl>
          </div>

          <div className={inView ? "animate-rise" : "opacity-0"} style={{ animationDelay: "80ms" }}>
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={fieldStyles}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={fieldStyles}
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className={`${fieldStyles} resize-none`}
                  placeholder="Tell me about the role or the project"
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                {status === "sent" ? "Opening your mail client" : "Send message"}
              </Button>

              <p className="text-sm text-subtle">
                This opens your own mail app with the message ready to send.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
