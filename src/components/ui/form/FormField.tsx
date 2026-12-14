import type { ComponentProps, ReactNode } from "react";

interface FieldProps {
  label: string;
  variant?: "default" | "search";
  required?: boolean;
}

const styles = {
  default: {
    field: "gap-2 rounded-xl border border-border p-4 focus-within:border-brand-500 focus-within:ring-1 focus-within:ring-brand-500",
    label: "text-xs leading-[1.25]",
    control: "text-[15px] leading-[1.2] placeholder:text-navy-900",
  },
  search: {
    field: "gap-1 border-t border-border px-3 py-2 first:border-t-0 focus-within:ring-2 focus-within:ring-brand-500 sm:border-t-0 sm:border-l sm:first:border-l-0",
    label: "text-[0.65rem] font-semibold",
    control: "h-7 border-0 text-sm placeholder:text-text-muted/70",
  },
};

function Field({ label, variant = "default", required, children }: FieldProps & { children: ReactNode }) {
  return (
    <label className={`flex min-w-0 flex-col ${styles[variant].field}`}>
      <span className={`text-text-muted ${styles[variant].label}`}>
        {label}{required && " *"}
      </span>
      {children}
    </label>
  );
}

type InputProps = FieldProps & ComponentProps<"input">;
type SelectProps = FieldProps & ComponentProps<"select">;

const controlClass = "w-full min-w-0 bg-transparent outline-none";

export function Input({ label, variant = "default", className = "", ...props }: InputProps) {
  return (
    <Field label={label} variant={variant} required={props.required}>
      <input {...props} className={`${controlClass} ${styles[variant].control} ${className}`} />
    </Field>
  );
}

export function Select({ label, variant = "default", className = "", ...props }: SelectProps) {
  return (
    <Field label={label} variant={variant} required={props.required}>
      <select {...props} className={`${controlClass} ${styles[variant].control} ${className}`} />
    </Field>
  );
}
