import CardGrid from "../cardGrid/CardGrid";
import { PropertyCard } from "../propertyCard/PropertyCard";
import type { PropertyListProps } from "./property.types";

export function PropertyList({ properties }: PropertyListProps) {
  return (
    <CardGrid>
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </CardGrid>
  );
}
