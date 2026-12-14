import type { Destination } from "../../types/destination";
import CardGrid from "../cardGrid/CardGrid";
import DestinationCard from "./destinationsCard/DestinationCard";

export default function DestinationGrid({ destinations }: { destinations: Destination[] }) {
  return (
    <CardGrid>
      {destinations.map((destination) => (
        <DestinationCard key={destination.id} destination={destination} />
      ))}
    </CardGrid>
  );
}
