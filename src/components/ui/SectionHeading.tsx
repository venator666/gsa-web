import { type ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
  invert = false,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
  /** Untuk section berlatar gelap. */
  invert?: boolean;
  className?: string;
}) {
  return (
    <div className={`${center ? "mx-auto max-w-2xl text-center" : ""} ${className}`}>
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-500">
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-2 text-3xl font-extrabold md:text-4xl ${
          invert ? "text-white" : "text-neutral-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 leading-relaxed ${invert ? "text-neutral-300" : "text-neutral-500"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
