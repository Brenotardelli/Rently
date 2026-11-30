import type { ButtonProps, ButtonSize, ButtonVariant } from "./Button.types";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-brand-500 text-white hover:bg-brand-600",
  secondary: "bg-navy-900 text-white hover:bg-brand-600",
  outline: "border border-border-light bg-white text-navy-900 hover:bg-surface",
  menu: "border border-border-light bg-white text-navy-900",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 py-2.5 text-xs",
  md: "min-h-11 px-7 py-3 text-sm",
};

export default function Button({ variant = "primary", size = "md", className = "", type = "button", children, ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-semibold transition-colors ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
