import { getCheckoutRoom, getRoomError } from "../checkout/getCheckoutRoom";
import { useEffect } from "react";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import BookingPriceSummary from "../../components/booking/BookingPriceSummary";
import GuestsSelect from "../../components/booking/GuestsSelect";
import StayDateFields from "../../components/booking/StayDateFields";
import Button from "../../components/ui/button/Button";
import ButtonLink from "../../components/ui/button/ButtonLink";
import { useStayDates } from "../../hooks/useStayDates/useStayDates";
import type { PropertyDetailsApi } from "../../types/propertyApi";
import { formatPrice } from "../../utils/formatPrice";

const buttonClass = "w-full rounded-xl py-4 font-heading font-bold leading-normal";

export default function PropertyBookingCard({ property }: { property: PropertyDetailsApi }) {
  const stay = useStayDates();
  const city = property.destination?.name;
  const room = getCheckoutRoom(property);
  const nightlyPrice = formatPrice(property.price_per_night);
  const capacityError = getRoomError(room, stay.guests);

  useEffect(() => {
    if (window.location.hash === "#property-booking-title") {
      document.getElementById("property-booking-title")?.scrollIntoView({ block: "start" });
    }
  }, []);

  return (
    <aside aria-labelledby="property-booking-title" className="grid h-fit gap-5 rounded-2xl border border-border bg-card p-6 shadow-[0_8px_32px_#123b4f14] lg:sticky lg:top-6">
      <h2 id="property-booking-title" className="scroll-mt-10 font-heading text-[22px] font-bold">
        {city ? `Your ${city} escape` : "Your stay"}
      </h2>
      <p className="font-heading text-[32px] font-bold">{nightlyPrice} / night</p>
      {room && (
        <p className="text-[13px] text-text-muted">
          {room.name}
          {room.breakfast_included && " · Breakfast included"}
        </p>
      )}

      <StayDateFields stay={stay} />

      <GuestsSelect label="Adults" value={stay.guests} onChange={(e) => stay.changeGuests(e.target.value)} />

      {capacityError && <p role="alert" className="text-sm text-red-700">{capacityError}</p>}
      {stay.error || capacityError ? (
        <Button disabled className={buttonClass + " opacity-50"}>
          Book Now
          <LuArrowRight size={16} aria-hidden="true" />
        </Button>
      ) : (
        <>
          <BookingPriceSummary pricePerNight={property.price_per_night} nights={stay.nights} taxesIncluded={property.taxes_included} />
          <ButtonLink to={`/checkout/${property.id}?${stay.search}`} className={buttonClass}>
            Book Now
            <LuArrowRight size={16} aria-hidden="true" />
          </ButtonLink>
        </>
      )}
      <p className="text-xs text-text-muted">Demo only. You won’t be charged.</p>
      <ul className="text-xs text-[#12816d]">
        {property.free_cancellation && (
          <li>
            <LuCheck aria-hidden="true" className="inline" /> Free cancellation
          </li>
        )}
        <li>
          <LuCheck aria-hidden="true" className="inline" /> No real payment required
        </li>
      </ul>
    </aside>
  );
}
