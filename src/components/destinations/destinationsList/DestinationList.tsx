import { useFeaturedDestinations } from "../../../hooks/useFeaturedDestinations/useFeaturedDestinations";
import { useSearchDestinations } from "../../../hooks/useSearchDestinations/useSearchDestinations";
import CardGrid from "../../cardGrid/CardGrid";
import SectionTitle from "../../sectionTitle/SectionTitle";
import DestinationCard from "../destinationsCard/DestinationCard";

interface DestinationListProps {
  searchTerm: string;
}

export default function DestinationList({ searchTerm }: DestinationListProps) {
  const hasSearch = Boolean(searchTerm);
  const featuredQuery = useFeaturedDestinations(!hasSearch);
  const searchQuery = useSearchDestinations(searchTerm);
  const { data: destinations, isPending, isError, isSuccess } = hasSearch ? searchQuery : featuredQuery;

  return (
    <section id="destinations" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle>{hasSearch ? `Destinations matching “${searchTerm}”` : "Somewhere you'll love"}</SectionTitle>
        {!hasSearch && (
          <p className="mt-2 text-sm text-text-muted">Old favorites. New discoveries. Where will you go next?</p>
        )}
        {isPending && (
          <div className="flex justify-center py-10">
            <div className="size-10 animate-spin rounded-full border-4 border-gray-300 border-t-brand-500" role="status" aria-label="Loading destinations" />
          </div>
        )}
        {isError && (
          <p role="alert" className="mt-6 text-sm text-red-600">Could not load destinations.</p>
        )}
        {isSuccess && (destinations.length > 0 ? (
          <CardGrid>
            {destinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </CardGrid>
        ) : (
          <p role="status" className="mt-6 text-sm text-text-muted">No destinations found.</p>
        ))}
      </div>
    </section>
  );
}
