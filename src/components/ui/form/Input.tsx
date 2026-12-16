import type { ComponentProps } from "react";
import FormField, { type FieldProps } from "./FormField";
import { controlClass, styles } from "./formStyles";

type InputProps = FieldProps & ComponentProps<"input">;

export default function Input({ label, variant = "default", className = "", ...props }: InputProps) {
  return (
    <FormField label={label} variant={variant} required={props.required}>
      <input {...props} className={`${controlClass} ${styles[variant].control} ${className}`} />
    </FormField>
  );
}
