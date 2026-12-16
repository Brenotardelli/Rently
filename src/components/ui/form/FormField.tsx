import type { ReactNode } from "react";
import { styles } from "./formStyles";

export interface FieldProps {
  label: string;
  variant?: keyof typeof styles;
  required?: boolean;
}

export default function FormField({ label, variant = "default", required, children }: FieldProps & { children: ReactNode }) {
  return (
    <label className={`flex min-w-0 ${styles[variant].field}`}>
      <span className={`text-text-muted ${styles[variant].label}`}>
        {label}{required && " *"}
      </span>
      {children}
    </label>
  );
}
