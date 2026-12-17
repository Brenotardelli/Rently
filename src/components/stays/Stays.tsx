import { useFeaturedProperties } from "../../hooks/useFeaturedProperties/useFeaturedProperties";
import { PropertyList } from "../propertyList/PropertyList";
import FeaturedSection from "../layout/FeaturedSection";

export default function Stays() {
  const { data: properties, isPending, isError, isSuccess } = useFeaturedProperties();

  return (
    <FeaturedSection
      id="stays"
      title="Good places. Great memories."
      action={{ label: "View all stays", to: "/stays" }}
      description="A few of our most-loved stays, chosen for the way they make you feel."
      className="scroll-mt-6 pb-14 sm:pb-16"
    >
      {isPending && (
        <p role="status" className="mt-6 text-sm text-text-muted">
          Loading featured stays...
        </p>
      )}
      {isError && (
        <p role="alert" className="mt-6 text-sm text-text-muted">
          Could not load featured stays.
        </p>
      )}
      {isSuccess && (properties.length > 0 ? <PropertyList properties={properties} /> : <p className="mt-6 text-sm text-text-muted">No featured stays to show right now.</p>)}
    </FeaturedSection>
  );
}
