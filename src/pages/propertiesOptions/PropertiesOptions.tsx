import { useParams } from "react-router-dom";
import SearchResultCard from "../../components/searchResultCard/SearchResultCard";
import SectionTitle from "../../components/sectionTitle/SectionTitle";
import Button from "../../components/ui/button/Button";
import { useProperties } from "../../hooks/useProperties/useProperties";

export default function PropertiesOptions() {
  const { slug } = useParams<{ slug: string }>();
  const destinationSlug = slug ?? "";
  const { data, isPending, isError, error, refetch } = useProperties(destinationSlug);

  if (!slug) {
    return <p className="bg-surface px-6 py-16 text-center text-text-muted">Destination not found.</p>;
  }

  if (isPending) {
    return <p className="bg-surface px-6 py-16 text-center text-text-muted">Loading stays...</p>;
  }

  if (isError) {
    return (
      <section className="bg-surface px-6 py-16 text-center text-text-muted" aria-live="polite">
        <p>{error.message}</p>
        <Button variant="secondary" className="mt-5" onClick={() => refetch()}>
          Try again
        </Button>
      </section>
    );
  }

  const { destination, properties } = data;

  return (
    <section aria-labelledby="search-results-title" className="bg-surface px-6 py-6 font-body text-navy-900">
      <div className="mx-auto grid max-w-226 gap-6">
        <SectionTitle>
          Stays in {destination.name}, {destination.country}
        </SectionTitle>
        {properties.map((property) => (
          <SearchResultCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
