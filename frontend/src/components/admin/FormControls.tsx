import type { ReactNode } from "react";

const inputStyle = "block w-full rounded-md border border-hairline bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle";
const labelStyle = "block space-y-2 text-sm font-medium";

export function Field({
  label,
  name,
  defaultValue = "",
  type = "text",
  required = false,
  placeholder,
  maxLength,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  type?: "text" | "email" | "url" | "date" | "password";
  required?: boolean;
  placeholder?: string;
  maxLength?: number;
}) {
  return (
    <label className={labelStyle}>
      <span>{label}</span>
      <input
        className={inputStyle}
        type={type}
        name={name}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
        maxLength={maxLength}
        autoComplete="off"
      />
    </label>
  );
}

export function TextArea({
  label,
  name,
  defaultValue = "",
  required = false,
  rows = 5,
  help,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  rows?: number;
  help?: string;
}) {
  return (
    <label className={labelStyle}>
      <span>{label}</span>
      <textarea name={name} defaultValue={defaultValue} required={required} rows={rows} className={`${inputStyle} leading-relaxed`} />
      {help && <span className="block text-xs font-normal text-subtle">{help}</span>}
    </label>
  );
}

export function EditorSection({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="border-t border-hairline py-10" id={title.toLowerCase().replaceAll(" ", "-")}>
      <h2 className="font-display text-3xl tracking-tight">{title}</h2>
      {description && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{description}</p>}
      <div className="mt-7">{children}</div>
    </section>
  );
}

export function Entry({ title, children, open = false }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group border-b border-hairline py-4 last:border-b-0">
      <summary className="cursor-pointer list-none text-base font-medium group-open:text-accent">
        {title} <span className="ml-2 text-sm font-normal text-subtle group-open:hidden">Edit</span>
      </summary>
      <div className="pt-6">{children}</div>
    </details>
  );
}

export function Fields({ children }: { children: ReactNode }) {
  return <div className="grid gap-5 md:grid-cols-2">{children}</div>;
}

export function FormActions({ children }: { children: ReactNode }) {
  return <div className="mt-6 flex flex-wrap gap-3">{children}</div>;
}

export function FormNote({ children }: { children: ReactNode }) {
  return <p className="mt-5 text-sm text-muted">{children}</p>;
}
