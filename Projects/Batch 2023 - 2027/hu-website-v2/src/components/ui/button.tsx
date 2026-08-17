import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClassMap: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-on-brand shadow-(--shadow-brand) hover:bg-brand-soft focus-visible:ring-brand/45",
  secondary:
    "border border-border-subtle bg-surface text-foreground shadow-sm hover:border-border-strong hover:bg-muted focus-visible:ring-foreground/20",
  ghost:
    "text-foreground-secondary hover:bg-muted hover:text-foreground focus-visible:ring-foreground/20",
};

const sizeClassMap: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-small",
  md: "h-10 px-4 text-small",
  lg: "h-12 px-5 text-body",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-(--radius-md) font-medium",
        "transition-all duration-150 active:scale-[0.97]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-50",
        variantClassMap[variant],
        sizeClassMap[size],
        className,
      )}
      type={type}
      {...props}
    />
  );
}
