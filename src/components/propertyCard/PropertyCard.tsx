import FavoriteButton from "../favorites/FavoriteButton";
import { useBookingSearch } from "../booking/useBookingSearch";
import { LuArrowRight, LuStar } from "react-icons/lu";
import { formatPrice } from "../../utils/formatPrice";
import ButtonLink from "../ui/button/ButtonLink";
import type { PropertyCardProps } from "./propertyCard.type";

export function PropertyCard({ property }: PropertyCardProps) {
  const search = useBookingSearch();

  return (
    <article className="relative flex flex-col overflow-hidden rounded-lg bg-white shadow-card">
      <FavoriteButton property={property} />
      <img src={property.image_url} alt={property.name} loading="lazy" className="aspect-video w-full object-cover" />

      <div className="flex flex-1 flex-col p-4">
        <p className="flex items-center gap-1 text-[0.65rem] font-medium text-brand-600">
          <LuStar fill="currentColor" aria-hidden="true" />
          {property.rating} ({property.review_count} reviews)
        </p>
        <h3 className="mt-2 text-base font-semibold">{property.name}</h3>
        <p className="mt-1 text-xs text-text-muted">{property.neighborhood}</p>
        <div className="mt-auto flex flex-wrap items-end gap-2 pt-3">
          <p className="text-sm font-semibold">
            {formatPrice(property.price_per_night)} <span className="font-normal text-text-muted">/ night</span>
          </p>
          <ButtonLink
            to={{ pathname: `/properties/${property.id}`, search }}
            variant="secondary"
            size="sm"
            className="ml-auto"
            aria-label={`Book ${property.name}`}
          >
            Book
            <LuArrowRight size={15} aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
