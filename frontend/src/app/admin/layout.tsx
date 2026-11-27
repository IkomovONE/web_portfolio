import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { SubmitButton } from "@/components/SubmitButton";
import { logoutAction } from "@/app/login/actions";
import { requireAuthor } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Content editor",
  robots: { index: false, follow: false },
};

// Authorization can redirect before an editor segment renders, so this
// protected area intentionally uses blocking navigation instead of a shell.
export const instant = false;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <AuthorArea>{children}</AuthorArea>
    </Suspense>
  );
}

async function AuthorArea({ children }: { children: React.ReactNode }) {
  await requireAuthor();
  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-28 lg:pt-36">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">Author area</p>
          <h1 className="mt-3 font-display text-5xl tracking-tight">Edit the portfolio</h1>
        </div>
        <form action={logoutAction}>
          <SubmitButton variant="outline" pendingLabel="Logging out…">Log out</SubmitButton>
        </form>
      </div>
      <AdminNav />
      {children}
    </div>
  );
}
