import type { ButtonSize, ButtonVariant } from "./Button.types";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-[#087861] text-white hover:bg-[#096552]",
  secondary: "bg-navy-900 text-white hover:bg-brand-600",
  outline: "border border-border-light bg-white text-navy-900 hover:bg-surface",
  menu: "border border-border-light bg-white text-navy-900",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 py-2.5 text-xs",
  md: "min-h-11 px-7 py-3 text-sm",
};

export function getButtonClassName(variant: ButtonVariant, size: ButtonSize, className = "") {
  return `inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;
}
