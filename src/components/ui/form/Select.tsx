import type { ComponentProps } from "react";
import FormField, { type FieldProps } from "./FormField";
import { controlClass, styles } from "./formStyles";

type SelectProps = FieldProps & ComponentProps<"select">;

export default function Select({ label, variant = "default", className = "", ...props }: SelectProps) {
  return (
    <FormField label={label} variant={variant} required={props.required}>
      <select {...props} className={`${controlClass} ${styles[variant].control} ${className}`} />
    </FormField>
  );
}
