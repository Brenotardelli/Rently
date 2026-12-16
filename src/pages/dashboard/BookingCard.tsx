import CancelStayDialog from "./CancelStayDialog";
import { Link } from "react-router-dom";
import type { Trip } from "../../services/trips";
import { formatPrice } from "../../utils/formatPrice";
import { getNights, localToday } from "../../utils/stay";

const date = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

export default function BookingCard({ trip, onCancel }: { trip: Trip; onCancel: (reference: string) => void }) {
  const dates = date.formatRange(new Date(trip.checkIn), new Date(trip.checkOut));
  const nights = getNights(trip.checkIn, trip.checkOut);
  const started = trip.checkIn <= localToday();

  return (
    <article className="grid items-center gap-6 rounded-2xl bg-card p-4 sm:grid-cols-[minmax(0,264px)_1fr] sm:p-6">
      <img src={trip.imageUrl} alt="" className="h-48 w-full rounded-xl object-cover sm:h-56" />
      <div className="grid gap-3 text-base text-text-muted">
        <p className="text-xs font-semibold text-[#116653]">{started ? "CURRENT" : "UPCOMING"} · {trip.reference}</p>
        <h3 className="font-heading text-2xl font-bold text-navy-900">
          <Link className="hover:underline" to={`/properties/${trip.propertyId}`}>{trip.propertyName}</Link>
        </h3>
        <p>{[trip.destination, trip.roomName].filter(Boolean).join(" · ")}</p>
        <p className="text-navy-900">
          {dates} · {nights} {nights === 1 ? "night" : "nights"} · {trip.guests} {trip.guests === 1 ? "adult" : "adults"}
        </p>
        <p>{formatPrice(trip.total, trip.currency)} total{trip.breakfastIncluded && " · Breakfast included"}</p>
        {!started && <CancelStayDialog trip={trip} dates={dates} onConfirm={onCancel} />}
      </div>
    </article>
  );
}
