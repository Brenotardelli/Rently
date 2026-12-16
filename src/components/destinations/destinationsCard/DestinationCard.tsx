import { useBookingSearch } from "../../booking/useBookingSearch";
import { Link } from "react-router-dom";
import type { Destination } from "../../../types/destination";

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  const search = useBookingSearch();
  return (
    <Link to={{ pathname: `/destinations/${destination.slug}`, search }} className="group min-w-0">
      <img
        src={destination.image_url}
        alt={destination.name}
        loading="lazy"
        className="aspect-4/2.5 w-full rounded-md object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <h3 className="mt-3 text-base font-semibold">{destination.name}</h3>
      <p className="mt-1 text-xs text-text-muted">{destination.tagline}</p>
    </Link>
  );
}
