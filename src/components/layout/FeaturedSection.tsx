import type { ReactNode } from "react";
import { LuArrowRight } from "react-icons/lu";
import { Link } from "react-router-dom";
import SectionTitle from "../sectionTitle/SectionTitle";

interface FeaturedSectionProps {
  id: string;
  title: string;
  description?: string;
  action?: { label: string; to: string };
  className: string;
  children: ReactNode;
}

export default function FeaturedSection({ id, title, description, action, className, children }: FeaturedSectionProps) {
  return (
    <section id={id} className={`px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="mx-auto max-w-7xl">
        <div className="sm:flex sm:items-start sm:justify-between sm:gap-6">
          <div className="min-w-0 wrap-anywhere">
            <SectionTitle>{title}</SectionTitle>
            {description && <p className="mt-2 text-sm text-text-muted">{description}</p>}
          </div>
          {action && (
            <Link
              to={action.to}
              className="mt-1 inline-flex min-h-11 shrink-0 items-center gap-2 rounded-sm text-sm font-semibold text-navy-900 underline-offset-4 hover:underline sm:mt-0"
            >
              {action.label}
              <LuArrowRight size={16} className="text-brand-600" aria-hidden="true" />
            </Link>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
