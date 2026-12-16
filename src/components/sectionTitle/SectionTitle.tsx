import type { ReactNode } from "react";

interface SectionTitleProps {
  as?: "h1" | "h2";
  id?: string;
  children: ReactNode;
}

export default function SectionTitle({ as: Heading = "h2", id, children }: SectionTitleProps) {
  return <Heading id={id} className="my-2 text-xl font-semibold tracking-tight sm:text-2xl">{children}</Heading>;
}
