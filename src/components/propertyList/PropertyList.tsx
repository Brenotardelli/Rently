import { PropertyCard } from "../propertyCard/PropertyCard";
import type { PropertyListProps } from "./property.types";

export function PropertyList({ properties }: PropertyListProps) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
