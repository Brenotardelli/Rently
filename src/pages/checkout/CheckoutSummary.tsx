import { LuCheck } from "react-icons/lu";
import BookingPriceSummary from "../../components/booking/BookingPriceSummary";
import PropertyStars from "../../components/propertyCard/PropertyStars";
import type { StayDates } from "../../hooks/useStayDates/useStayDates";
import type { PropertyDetailsApi } from "../../types/propertyApi";
import { getCheckoutRoom } from "./getCheckoutRoom";
import CheckoutDates from "./CheckoutDates";

interface CheckoutSummaryProps {
  property: PropertyDetailsApi;
  stay: StayDates;
}

export default function CheckoutSummary({ property, stay }: CheckoutSummaryProps) {
  const room = getCheckoutRoom(property);
  const destination = property.destination;

  return (
    <aside aria-label="Your booking summary" className="grid min-w-0 gap-4 rounded-2xl border border-border bg-card p-5 lg:col-start-2 lg:row-start-1 lg:gap-6 lg:p-8">
      <img
        src={property.property_images[0]?.image_url || property.image_url}
        alt={property.property_images[0]?.alt || property.name}
        className="h-42 w-full rounded-2xl object-cover lg:h-52 lg:rounded-xl"
      />
      {destination && (
        <p className="hidden font-heading text-[11px] font-bold text-[#94703d] uppercase lg:block">
          <PropertyStars count={property.stars} /> {destination.name}, {destination.country}
        </p>
      )}
      <h2 className="font-heading text-[22px] font-bold lg:text-2xl lg:leading-[1.45]">{property.name}</h2>
      <div className="text-[13px] text-text-muted lg:text-sm">
        {room && <p>{room.name}</p>}
        <p>
          {room?.breakfast_included && "Breakfast included · "}
          {stay.guests} {stay.guests === "1" ? "adult" : "adults"}
        </p>
      </div>

      <CheckoutDates stay={stay} />

      {!stay.error && (
        <div aria-live="polite" className="grid gap-6">
          <h3 className="hidden font-heading text-xl font-bold lg:block">Your price summary</h3>
          <BookingPriceSummary variant="checkout" pricePerNight={property.price_per_night} nights={stay.nights} taxesIncluded={property.taxes_included} />
          {property.taxes_included && <p className="hidden text-xs text-text-muted lg:block">No hidden fees. No surprises.</p>}
        </div>
      )}
      <div className="text-xs text-[#12816d] lg:text-[13px]">
        {property.free_cancellation && (
          <p>
            <LuCheck className="inline" aria-hidden="true" /> Free cancellation
          </p>
        )}
        <p className="hidden lg:block">
          <LuCheck className="inline" aria-hidden="true" /> Best price, thoughtfully chosen
        </p>
      </div>
    </aside>
  );
}
