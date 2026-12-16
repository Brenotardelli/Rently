import type { PropertyApi } from "../../types/propertyApi";
import { formatPrice } from "../../utils/formatPrice";
import Button from "../ui/button/Button";

export default function SearchResultCard({ property }: { property: PropertyApi }) {
  const rating = `${property.rating} ${property.rating_label}`;
  const stars = property.stars ? "★".repeat(property.stars) : "Guest favorite";
  const nightlyPrice = formatPrice(property.price_per_night);

  return (
    <div>
      <article className="grid gap-3 rounded-2xl bg-card p-4 ring-1 ring-border ring-inset md:grid-cols-[minmax(0,248fr)_minmax(0,336fr)_minmax(0,240fr)] md:items-start md:gap-6">
        <img src={property.image_url} alt={property.name} width={1264} height={848} loading="lazy" className="h-50 w-full rounded-2xl object-cover md:h-56 md:rounded-xl" />
        <div className="space-y-3 md:p-1">
          <p className="font-heading text-xs font-bold text-brand-600 md:hidden">
            {rating} · {property.review_count.toLocaleString("en-IE")} reviews
          </p>
          <p className="hidden font-heading text-[11px] font-bold text-[#94703d] md:block">
            {stars} · {property.rently_select ? "RENTLY SELECT" : property.property_type.toUpperCase()}
          </p>
          <h2 className="font-heading text-[21px] leading-snug font-bold">{property.name}</h2>
          <p className="text-[13px] text-text-muted">
            {property.neighborhood} · {property.distance_from_center_km.toFixed(1)} km from center
          </p>
          <p className="text-xs text-text-muted">{property.headline}</p>
          <div className="space-y-1 text-xs text-brand-600 md:text-[13px]">
            {property.free_cancellation && <p>✓ Free cancellation</p>}
            {property.pay_later && <p>✓ No prepayment needed</p>}
          </div>
        </div>
        <div className="space-y-3 md:p-1">
          <p className="hidden font-heading font-bold md:block">{rating}</p>
          <p className="hidden text-xs text-text-muted md:block">{property.review_count.toLocaleString("en-IE")} reviews</p>
          <div className="grid grid-cols-2 items-start gap-3 md:grid-cols-1">
            <p className="font-heading text-xl leading-tight font-bold md:text-[28px]">
              {nightlyPrice}
              <span className="md:hidden"> / night</span>
            </p>
            <p className="text-[11px] text-text-muted md:text-xs">per night · {property.taxes_included ? "includes taxes" : "taxes may apply"}</p>
          </div>
          <Button variant="primary" className="w-full">
            See availability
          </Button>
        </div>
      </article>
    </div>
  );
}
