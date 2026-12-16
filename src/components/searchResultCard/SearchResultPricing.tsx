import { useBookingSearch } from "../booking/useBookingSearch";
import { LuArrowRight } from "react-icons/lu";
import type { PropertyApi } from "../../types/propertyApi";
import { formatPrice } from "../../utils/formatPrice";
import ButtonLink from "../ui/button/ButtonLink";

interface SearchResultPricingProps {
  property: PropertyApi;
  rating: string;
  reviews: string;
}

export default function SearchResultPricing({ property, rating, reviews }: SearchResultPricingProps) {
  const nightlyPrice = formatPrice(property.price_per_night);
  const search = useBookingSearch();

  return (
    <div className="space-y-3 md:p-1">
      <p className="hidden font-heading font-bold md:block">{rating}</p>
      <p className="hidden text-xs text-text-muted md:block">{reviews}</p>
      <div className="grid grid-cols-2 items-start gap-3 md:grid-cols-1">
        <p className="font-heading text-xl leading-tight font-bold md:text-[28px]">
          {nightlyPrice}
          <span className="md:hidden"> / night</span>
        </p>
        <p className="text-[11px] text-text-muted md:text-xs">per night · {property.taxes_included ? "includes taxes" : "taxes may apply"}</p>
      </div>
      <ButtonLink to={{ pathname: `/properties/${property.id}`, search }} className="w-full">
        See availability
        <LuArrowRight size={16} aria-hidden="true" />
      </ButtonLink>
    </div>
  );
}
