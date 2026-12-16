import { Link } from "react-router-dom";
import type { Trip } from "../../services/trips";
import { formatPrice } from "../../utils/formatPrice";

export default function PastStays({ title, trips }: { title: string; trips: Trip[] }) {
  if (!trips.length) return null;
  return (
    <section className="grid gap-4">
      <h2 className="font-heading text-2xl font-bold">{title}</h2>
      <ul className="grid gap-6 rounded-2xl bg-card p-6 text-text-muted">
        {trips.map((trip) => (
          <li key={trip.reference} className="grid gap-2 sm:grid-cols-[1fr_auto]">
            <div>
              <h3 className="font-heading font-bold text-navy-900">{trip.propertyName}</h3>
              <p className="text-sm">{trip.checkIn} – {trip.checkOut} · {trip.cancelled ? "Cancelled" : "Completed"}</p>
            </div>
            <p>{formatPrice(trip.total, trip.currency)} · <Link className="underline" to={`/properties/${trip.propertyId}`}>View hotel</Link></p>
          </li>
        ))}
      </ul>
    </section>
  );
}
