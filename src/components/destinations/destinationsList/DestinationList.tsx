import { useFeaturedDestinations } from "../../../hooks/useFeaturedDestinations/useFeaturedDestinations";
import { useSearchDestinations } from "../../../hooks/useSearchDestinations/useSearchDestinations";
import FeaturedSection from "../../layout/FeaturedSection";
import DestinationGrid from "../DestinationGrid";

interface DestinationListProps {
  searchTerm: string;
}

export default function DestinationList({ searchTerm }: DestinationListProps) {
  const hasSearch = Boolean(searchTerm);
  const featuredQuery = useFeaturedDestinations(!hasSearch);
  const searchQuery = useSearchDestinations(searchTerm);
  const { data: destinations, isPending, isError, isSuccess } = hasSearch ? searchQuery : featuredQuery;

  return (
    <FeaturedSection
      id="destinations"
      action={{ label: "View all destinations", to: "/destinations" }}
      title={hasSearch ? `Destinations matching “${searchTerm}”` : "Somewhere you'll love"}
      description={hasSearch ? undefined : "Old favorites. New discoveries. Where will you go next?"}
      className="py-12 sm:py-16"
    >
      {isPending && (
        <div className="flex justify-center py-10">
          <div className="size-10 animate-spin rounded-full border-4 border-gray-300 border-t-brand-500" role="status" aria-label="Loading destinations" />
        </div>
      )}
      {isError && (
        <p role="alert" className="mt-6 text-sm text-red-600">Could not load destinations.</p>
      )}
      {isSuccess && (destinations.length > 0 ? (
        <DestinationGrid destinations={destinations} />
      ) : (
        <p role="status" className="mt-6 text-sm text-text-muted">No destinations found.</p>
      ))}
    </FeaturedSection>
  );
}
