import { type ReactNode } from "react";

export function Card({
  children,
  className = "",
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  /** Efek angkat saat hover. */
  hover?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border border-neutral-200 bg-white ${
        hover
          ? "transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
