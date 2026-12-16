import { Link, type LinkProps } from "react-router-dom";
import type { ButtonProps } from "./Button.types";
import { getButtonClassName } from "./buttonStyles";

type ButtonLinkProps = LinkProps & Pick<ButtonProps, "variant" | "size">;

export default function ButtonLink({ variant = "primary", size = "md", className, ...props }: ButtonLinkProps) {
  return <Link {...props} className={getButtonClassName(variant, size, className)} />;
}
