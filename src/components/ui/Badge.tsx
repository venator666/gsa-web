import { type ReactNode } from "react";

type Tone = "brand" | "accent" | "neutral" | "success";

const tones: Record<Tone, string> = {
  brand: "bg-brand-100 text-brand-700",
  accent: "bg-accent-100 text-accent-700",
  neutral: "bg-neutral-100 text-neutral-600",
  success: "bg-green-100 text-green-700",
};

export function Badge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
