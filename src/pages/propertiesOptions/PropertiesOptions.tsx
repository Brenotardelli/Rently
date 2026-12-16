import UrlSearchForm from "../../components/searchForm/UrlSearchForm";
import { useNameFilter } from "../../components/searchForm/useNameFilter";
import SearchResultCard from "../../components/searchResultCard/SearchResultCard";
import SectionTitle from "../../components/sectionTitle/SectionTitle";
import Button from "../../components/ui/button/Button";
import { useProperties } from "../../hooks/useProperties/useProperties";

type PropertiesOptionsProps = {
  slug: string;
};

export default function PropertiesOptions({ slug }: PropertiesOptionsProps) {
  const { data, isPending, isError, error, refetch } = useProperties(slug);
  const properties = useNameFilter(data?.properties ?? [], "hotel");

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

  const { destination } = data;

  return (
    <section aria-labelledby="search-results-title" className="bg-surface px-6 py-6 font-body text-navy-900">
      <div className="mx-auto grid max-w-226 gap-6">
        <SectionTitle as="h1" id="search-results-title">
          Stays in {destination.name}, {destination.country}
        </SectionTitle>
        <UrlSearchForm searchType="hotel" />
        {!properties.length && <p role="status" className="text-text-muted">No stays found in {destination.name}.</p>}
        {properties.map((property) => (
          <SearchResultCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
