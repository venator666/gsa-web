import { type ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "dark";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-sm shadow-brand-600/20",
  secondary: "bg-accent-500 text-white hover:bg-accent-600 shadow-sm shadow-accent-500/20",
  outline: "border border-brand-600 text-brand-600 hover:bg-brand-50",
  ghost: "text-neutral-700 hover:bg-neutral-100",
  dark: "bg-neutral-900 text-white hover:bg-neutral-800",
};

const sizes: Record<Size, string> = {
  sm: "px-3.5 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 focus-visible:ring-offset-2 active:scale-[0.98]";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  fullWidth?: boolean;
};

/** Tombol aksi. Render sebagai <button> bila diberi onClick, selain itu <a>. */
export function Button({
  children,
  onClick,
  href,
  type = "button",
  external = false,
  disabled = false,
  variant = "primary",
  size = "md",
  className = "",
  fullWidth = false,
}: CommonProps & {
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit";
  external?: boolean;
  disabled?: boolean;
}) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${
    disabled ? "cursor-not-allowed opacity-50" : ""
  } ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}
