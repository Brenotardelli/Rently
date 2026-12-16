import { useState } from "react";
import { LuPencil } from "react-icons/lu";
import StayDateFields from "../../components/booking/StayDateFields";
import Button from "../../components/ui/button/Button";
import type { StayDates } from "../../hooks/useStayDates/useStayDates";

const fullDate = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" });
const weekdayDate = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function CheckoutDates({ stay }: { stay: StayDates }) {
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
