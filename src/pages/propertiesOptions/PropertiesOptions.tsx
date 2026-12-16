import UrlSearchForm from "../../components/searchForm/UrlSearchForm";
import { useNameFilter } from "../../components/searchForm/useNameFilter";
import StayResults from "../../components/filters/StayResults";
import SectionTitle from "../../components/sectionTitle/SectionTitle";
import Button from "../../components/ui/button/Button";
import ButtonLink from "../../components/ui/button/ButtonLink";
import { useProperties } from "../../hooks/useProperties/useProperties";

type PropertiesOptionsProps = {
  slug: string;
};

export default function PropertiesOptions({ slug }: PropertiesOptionsProps) {
  const { data, isPending, isError, refetch } = useProperties(slug);
  const properties = useNameFilter(data?.properties ?? [], "hotel");

  if (!slug || data === null) {
    return (
      <section className="bg-surface px-6 py-16 text-center text-navy-900">
        <h1 className="mb-5 font-heading text-2xl font-bold">Destination not found</h1>
        <ButtonLink to="/destinations">Explore destinations</ButtonLink>
      </section>
    );
  }

  if (isPending) {
    return <p className="bg-surface px-6 py-16 text-center text-text-muted">Loading stays...</p>;
  }

  if (isError) {
    return (
      <section className="bg-surface px-6 py-16 text-center text-text-muted" aria-live="polite">
        <p role="alert">Couldn’t load stays for this destination.</p>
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
        {data.properties.length ? (
          <>
            <UrlSearchForm searchType="hotel" />
            <StayResults properties={properties} list />
          </>
        ) : (
          <p role="status" className="text-text-muted">No stays available in {destination.name}.</p>
        )}
      </div>
    </section>
  );
}
