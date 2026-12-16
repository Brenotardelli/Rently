import type { ReactNode } from "react";
import UrlSearchForm from "../searchForm/UrlSearchForm";
import type { SearchType } from "../searchForm/SearchForm";
import Button from "../ui/button/Button";

interface ListingPageProps {
  title: string;
  searchType: SearchType;
  status: "pending" | "error" | "success";
  isEmpty: boolean;
  onRetry: () => void;
  children: ReactNode;
}

export default function ListingPage({ title, searchType, status, isEmpty, onRetry, children }: ListingPageProps) {
  const subject = title.toLowerCase();
  const titleId = `${subject}-title`;

  return (
    <section className="bg-surface px-4 py-12 text-navy-900 sm:px-6 sm:py-16 lg:px-8" aria-labelledby={titleId}>
      <div className="mx-auto max-w-7xl">
        <h1 id={titleId} className="font-heading text-3xl font-bold sm:text-4xl">{title}</h1>
        <div className="mt-6">
          <UrlSearchForm searchType={searchType} />
        </div>
        {status === "pending" && <p role="status" className="mt-6 text-text-muted">Loading {subject}...</p>}
        {status === "error" && (
          <div className="mt-6 space-y-3">
            <p role="alert" className="text-text-muted">Could not load {subject}.</p>
            <Button variant="secondary" onClick={onRetry}>Try again</Button>
          </div>
        )}
        {status === "success" && (isEmpty ? (
          <p role="status" className="mt-6 text-text-muted">No {subject} found.</p>
        ) : children)}
      </div>
    </section>
  );
}
