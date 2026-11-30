import { useFeaturedDestinations } from "../../../hooks/useFeaturedDestinations/useFeaturedDestinations";
import CardGrid from "../../cardGrid/CardGrid";
import SectionTitle from "../../sectionTitle/SectionTitle";
import DestinationCard from "../destinationsCard/DestinationCard";

export default function DestinationList() {
  const { data: destinations, isLoading, error } = useFeaturedDestinations();

  if (isLoading) {
    return (
      <section id="destinations" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto flex max-w-7xl justify-center py-10">
          <div className="size-10 animate-spin rounded-full border-4 border-gray-300 border-t-brand-500" role="status" aria-label="Loading destinations" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="destinations" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl text-sm text-red-600" role="alert">
          {error.message}
        </div>
      </section>
    );
  }

  return (
    <section id="destinations" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle>Somewhere you&apos;ll love</SectionTitle>
        <p className="mt-2 text-sm text-text-muted">Old favorites. New discoveries. Where will you go next?</p>
        <CardGrid>
          {destinations?.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </CardGrid>
      </div>
    </section>
  );
}
