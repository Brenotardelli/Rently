import { useFeaturedProperties } from "../../hooks/useFeaturedProperties/useFeaturedProperties";
import { PropertyList } from "../propertyList/PropertyList";
import SectionTitle from "../sectionTitle/SectionTitle";

export default function Stays() {
  const { data: properties, isPending, isError, isSuccess } = useFeaturedProperties();

  return (
    <section id="stays" className="scroll-mt-6 px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle>Good places. Great memories.</SectionTitle>
        <p className="mt-2 text-sm text-text-muted">A few of our most-loved stays, chosen for the way they make you feel.</p>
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
      </div>
    </section>
  );
}
