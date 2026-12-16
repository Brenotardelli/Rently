import { useState } from "react";
import { LuCheck, LuPencil } from "react-icons/lu";
import BookingPriceSummary from "../../components/booking/BookingPriceSummary";
import StayDateFields from "../../components/booking/StayDateFields";
import PropertyStars from "../../components/propertyCard/PropertyStars";
import Button from "../../components/ui/button/Button";
import type { StayDates } from "../../hooks/useStayDates/useStayDates";
import type { PropertyDetailsApi } from "../../types/propertyApi";

const fullDate = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" });
const weekdayDate = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

function CheckoutDates({ stay }: { stay: StayDates }) {
  const [editing, setEditing] = useState(Boolean(stay.error));

  if (editing || stay.error) {
    return (
      <div className="grid gap-3">
        <StayDateFields stay={stay} />
        <Button size="sm" variant="outline" disabled={Boolean(stay.error)} onClick={() => setEditing(false)}>
          Done
        </Button>
      </div>
    );
  }

  const arrival = new Date(stay.checkIn);
  const departure = new Date(stay.checkOut);

  return (
    <button
      type="button"
      onClick={() => setEditing(true)}
      aria-label={`Edit dates, ${fullDate.format(arrival)} to ${fullDate.format(departure)}`}
      className="group relative cursor-pointer rounded-lg text-left focus-visible:outline-brand-600"
    >
      <span className="block pr-6 font-heading text-[15px] font-bold lg:hidden">
        {shortDate.formatRange(arrival, departure)} · {stay.nights} {stay.nights === 1 ? "night" : "nights"}
      </span>
      <span className="hidden grid-cols-2 gap-4 text-text-muted lg:grid">
        <span className="grid gap-4">
          <span className="text-[11px]">CHECK-IN</span>
          <time dateTime={stay.checkIn} className="font-heading text-[15px] font-bold text-navy-900">
            {weekdayDate.format(arrival)}
          </time>
          <span className="text-xs">From 3:00 PM</span>
        </span>
        <span className="grid gap-4">
          <span className="text-[11px]">CHECK-OUT</span>
          <time dateTime={stay.checkOut} className="font-heading text-[15px] font-bold text-navy-900">
            {weekdayDate.format(departure)}
          </time>
          <span className="text-xs">Until 12:00 PM</span>
        </span>
      </span>
      <LuPencil aria-hidden="true" size={15} className="absolute top-0 right-0 text-brand-600 group-hover:text-navy-900" />
    </button>
  );
}

interface CheckoutSummaryProps {
  property: PropertyDetailsApi;
  stay: StayDates;
}

export default function CheckoutSummary({ property, stay }: CheckoutSummaryProps) {
  const room = property.rooms.find((room) => room.price_per_night === property.price_per_night);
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
