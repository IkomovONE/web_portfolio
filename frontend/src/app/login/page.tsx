import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Author login",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <section className="px-6 pb-24 pt-32 lg:pt-44">
      <div className="mx-auto max-w-md">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">Private area</p>
        <h1 className="mt-5 font-display text-5xl tracking-tight">Author&apos;s log in</h1>
        <p className="mt-5 text-sm leading-relaxed text-muted">Log in to edit the portfolio content and pictures.</p>
        <LoginForm />
      </div>
    </section>
  );
}
