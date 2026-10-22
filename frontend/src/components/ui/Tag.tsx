"use client";

interface TagProps {
  children: React.ReactNode;
  variant?: "default" | "accent";
  size?: "sm" | "md";
  className?: string;
}

// A quiet label. Tags in this design are set in the body colour on a hairline
// background, never in a saturated fill, so a row of them reads as one line of
// text rather than a row of chips.
export function Tag({ children, variant = "default", size = "md", className = "" }: TagProps) {
  const variants = {
    default: "bg-transparent text-muted border-hairline",
    accent: "bg-accent-tint text-accent border-transparent",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-sm",
  };

  return (
    <span
      className={`inline-flex items-center font-medium border rounded-sm ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  );
}
