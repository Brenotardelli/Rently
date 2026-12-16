import { LuCheck, LuHotel } from "react-icons/lu";
import type { BookingConfirmationData } from "../../types/bookingConfirmation";
import { formatPrice } from "../../utils/formatPrice";
import { panel } from "./confirmationStyles";

const tripDate = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

export default function ConfirmedStay({ booking }: { booking: BookingConfirmationData }) {
  const tripDetails = [
    { label: "Check-in", value: tripDate.format(new Date(booking.checkIn)) },
    { label: "Check-out", value: tripDate.format(new Date(booking.checkOut)) },
    { label: "Length of stay", value: `${booking.nights} ${booking.nights === 1 ? "night" : "nights"}` },
    { label: "Total", value: `${formatPrice(booking.total, booking.currency)} ${booking.currency}` },
  ];

  return (
    <section aria-labelledby="confirmed-hotel" className={panel}>
      <div className="grid gap-1 rounded-xl bg-[#e4f0ea] p-4 md:grid-cols-2 md:gap-6">
        <p className="font-heading text-[15px] font-bold text-[#12816d]">
          Booking reference: <span className="whitespace-nowrap">{booking.reference}</span>
        </p>
      </div>

      <div className="grid items-start gap-4 md:grid-cols-[248px_1fr] md:gap-6">
        {booking.imageUrl ? (
          <img src={booking.imageUrl} alt="" className="h-44 w-full rounded-xl object-cover" />
        ) : (
          <div className="grid h-44 place-items-center rounded-xl bg-surface text-text-muted">
            <LuHotel size={40} aria-hidden="true" />
          </div>
        )}
        <div className="grid gap-2 md:gap-3">
          <h2 id="confirmed-hotel" className="font-heading text-[22px] font-bold md:text-[28px]">
            {booking.propertyName}
          </h2>
          {booking.address && <p className="text-sm leading-[1.45] text-text-muted">{booking.address}</p>}
          {booking.roomName && (
            <p className="text-[15px]">
              {booking.roomName}
              {booking.breakfastIncluded && " · Breakfast included"}
            </p>
          )}
          <p className="text-sm leading-[1.45] text-text-muted">
            Lead guest: {booking.firstName} {booking.lastName} · {booking.guests} {booking.guests === 1 ? "adult" : "adults"}
          </p>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-4 rounded-xl bg-surface p-4 md:grid-cols-4 md:gap-6 md:p-6">
        {tripDetails.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-[10px] uppercase text-text-muted">{label}</dt>
            <dd className="mt-2 font-heading text-[14px] font-bold sm:text-[16px]">{value}</dd>
          </div>
        ))}
      </dl>
      {booking.freeCancellation && (
        <p className="flex items-center gap-1 text-sm leading-[1.45] text-[#12816d]">
          <LuCheck size={14} aria-hidden="true" /> Free cancellation available
        </p>
      )}
    </section>
  );
}
