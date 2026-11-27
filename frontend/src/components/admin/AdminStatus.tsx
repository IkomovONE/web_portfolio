import { Suspense } from "react";

type AdminStatusProps = {
  searchParams: Promise<{ message?: string; error?: string }>;
};

export function AdminStatus({ searchParams }: AdminStatusProps) {
  return (
    <Suspense>
      <StatusMessage searchParams={searchParams} />
    </Suspense>
  );
}

async function StatusMessage({ searchParams }: AdminStatusProps) {
  const { message, error } = await searchParams;

  if (!message && !error) return null;

  return (
    <p role="status" className={`mb-6 border-t border-hairline pt-5 text-sm ${error ? "text-accent" : "text-muted"}`}>
      {error || message}
    </p>
  );
}
