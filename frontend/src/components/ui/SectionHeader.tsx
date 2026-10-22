interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
}

// Every section opens the same way: a small accent label, a display heading,
// one line of context. Left aligned, ruled by space rather than by a badge.
export function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-12 lg:mb-16">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{label}</p>
      <h2 className="font-display text-3xl lg:text-4xl tracking-tight mt-4 text-balance">{title}</h2>
      {description && (
        <p className="text-muted mt-4 max-w-2xl text-pretty">{description}</p>
      )}
    </div>
  );
}
