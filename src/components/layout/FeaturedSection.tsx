import type { ReactNode } from "react";
import SectionTitle from "../sectionTitle/SectionTitle";

interface FeaturedSectionProps {
  id: string;
  title: string;
  description?: string;
  className: string;
  children: ReactNode;
}

export default function FeaturedSection({ id, title, description, className, children }: FeaturedSectionProps) {
  return (
    <section id={id} className={`px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="mx-auto max-w-7xl">
        <SectionTitle>{title}</SectionTitle>
        {description && <p className="mt-2 text-sm text-text-muted">{description}</p>}
        {children}
      </div>
    </section>
  );
}
