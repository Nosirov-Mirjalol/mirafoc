import { type ButtonHTMLAttributes, type ReactNode } from "react";

type ButtonVariant = "pill" | "ghost" | "solid";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}
const variantStyles: Record<ButtonVariant, string> = {
  pill: "bg-primary text-on-primary rounded-full px-6 py-2.5 shadow-sm hover:-translate-y-0.5 hover:shadow-cta",
  ghost:
    "bg-surface-container-lowest text-on-surface-variant border border-outline-variant rounded-full px-6 py-2.5 hover:bg-surface-container-low hover:border-primary-container",
  solid:
    "bg-primary text-on-primary rounded-lg px-6 py-3 shadow-[0px_4px_14px_rgba(139,147,255,0.25)] hover:-translate-y-0.5 hover:shadow-lg",
};

export default function Button({
  variant = "pill",
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`font-label-md text-label-md transition-all duration-200 active:scale-95 inline-flex items-center justify-center gap-2 ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}