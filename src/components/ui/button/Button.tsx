import type { ButtonProps } from "./Button.types";
import { getButtonClassName } from "./buttonStyles";

export default function Button({ variant = "primary", size = "md", className = "", type = "button", children, ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClassName(variant, size, className)}
      {...props}
    >
      {children}
    </button>
  );
}
