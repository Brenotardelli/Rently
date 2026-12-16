import FavoriteButton from "../favorites/FavoriteButton";
import { LuCheck, LuMapPin } from "react-icons/lu";
import type { PropertyApi } from "../../types/propertyApi";
import PropertyStars from "../propertyCard/PropertyStars";
import SearchResultPricing from "./SearchResultPricing";

export default function SearchResultCard({ property }: { property: PropertyApi }) {
  const rating = `${property.rating} ${property.rating_label}`;
  const reviews = `${property.review_count.toLocaleString("en-IE")} reviews`;

  return (
    <article className="relative grid gap-3 rounded-2xl bg-card p-4 ring-1 ring-border ring-inset md:grid-cols-[minmax(0,248fr)_minmax(0,336fr)_minmax(0,240fr)] md:items-start md:gap-6">
      <div className="relative">
        <FavoriteButton property={property} />
        <img src={property.image_url} alt={property.name} width={1264} height={848} loading="lazy" className="h-50 w-full rounded-2xl object-cover md:h-56 md:rounded-xl" />
      </div>
      <div className="space-y-3 md:p-1">
        <p className="font-heading text-xs font-bold text-brand-600 md:hidden">
          {rating} · {reviews}
        </p>
        <p className="hidden font-heading text-[11px] font-bold text-[#94703d] md:block">
          {property.stars ? <PropertyStars count={property.stars} /> : "Guest favorite"} · {property.rently_select ? "RENTLY SELECT" : property.property_type.toUpperCase()}
        </p>
        <h2 className="font-heading text-[21px] leading-snug font-bold">{property.name}</h2>
        <p className="text-[13px] text-text-muted">
          <LuMapPin className="mr-1 inline" aria-hidden="true" />
          {property.neighborhood} · {property.distance_from_center_km.toFixed(1)} km from center
        </p>
        <p className="text-xs text-text-muted">{property.headline}</p>
        <div className="space-y-1 text-xs text-brand-600 md:text-[13px]">
          {property.free_cancellation && (
            <p>
              <LuCheck className="inline" aria-hidden="true" /> Free cancellation
            </p>
          )}
          {property.pay_later && (
            <p>
              <LuCheck className="inline" aria-hidden="true" /> No prepayment needed
            </p>
          )}
        </div>
      </div>
      <SearchResultPricing property={property} rating={rating} reviews={reviews} />
    </article>
  );
}
