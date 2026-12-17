import { useAuth } from "../../hooks/useAuth/useAuth";
import { useTravelData } from "../../hooks/useTravelData";
import { getSavedTripStatus } from "../../services/trips";
import { useEffect } from "react";
import { LuCheck } from "react-icons/lu";
import { useLocation } from "react-router-dom";
import Button from "../../components/ui/button/Button";
import ButtonLink from "../../components/ui/button/ButtonLink";
import type { BookingConfirmationData } from "../../types/bookingConfirmation";
import ConfirmedStay from "./ConfirmedStay";
import { panel } from "./confirmationStyles";

const arrivalDate = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", timeZone: "UTC" });
const statusMessages = {
  cancelled: { title: "Booking cancelled", message: "This stay has been cancelled." },
  missing: { title: "Booking not found", message: "We couldn’t find your booking details." },
  unavailable: { title: "Booking status unavailable", message: "We couldn’t check your saved booking. Please try again later." },
};
const action = "w-full rounded-xl! px-4! py-4! font-heading font-bold! leading-[normal] disabled:cursor-default sm:w-[248px]";

export default function BookingConfirmation() {
  const { user, loading } = useAuth();
  const { data: travelData, isPending } = useTravelData();
  const state: { booking: BookingConfirmationData; owner: string | null; saved: boolean } | null = useLocation().state;
  const booking = state?.owner === (user?.id ?? null) ? state?.booking : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (loading || (user && isPending)) return <p role="status">Loading confirmation…</p>;
  const status = booking && state?.saved ? getSavedTripStatus(travelData ?? null, booking.reference) : "confirmed";
  const notice = status === "confirmed" ? null : statusMessages[status];
  if (!booking || notice) {
    const { title, message } = notice ?? statusMessages.missing;
    return (
      <div className="bg-surface px-4 py-16 text-center text-navy-900 sm:px-8">
        <section className={`${panel} mx-auto max-w-lg justify-items-center`}>
          <h1 className="font-heading text-2xl font-bold md:text-[32px]">{title}</h1>
          <p className="text-text-muted">{message}</p>
          {status === "cancelled" && <p className="break-all">{booking?.propertyName} · {booking?.reference}</p>}
          {user ? <ButtonLink to="/dashboard">My bookings</ButtonLink> : <ButtonLink to="/">Back to home</ButtonLink>}
        </section>
      </div>
    );
  }

  return (
    <div className="bg-surface px-4 font-body leading-[1.45] text-navy-900 [--color-surface:#f4f6f5] [--color-text-muted:#52645e] sm:px-8">
      <div className="mx-auto grid max-w-240 gap-6 py-10 md:gap-8 md:py-16">
        <header className="grid justify-items-center gap-3 text-center md:gap-4">
          <div className="rounded-full bg-[#dcefe7] p-5">
            <LuCheck size={24} strokeWidth={1.8} aria-hidden="true" />
          </div>
          <h1 className="font-heading text-[28px] font-bold md:text-[40px]">Booking confirmation</h1>
          <p className="text-text-muted">
            {booking.destination || booking.propertyName} is calling, {booking.firstName}. Your next chapter starts on{" "}
            {arrivalDate.format(new Date(booking.checkIn))}.
          </p>
          <p className="break-all text-sm leading-[1.45] text-text-muted">Contact email: {booking.email}</p>
        </header>

        {user && !state?.saved && (
          <p className="text-center text-sm text-text-muted" role="alert">
            We couldn’t save this stay to your dashboard. Print a copy for your records.
          </p>
        )}
        <ConfirmedStay booking={booking} />

        <div className="flex flex-col flex-wrap justify-center print:hidden gap-3 sm:flex-row sm:gap-4">
          <ButtonLink to={user ? "/dashboard" : "/register"} className={action}>
            {user ? "My bookings" : "Create an account"}
          </ButtonLink>
          {!user && <ButtonLink variant="outline" to="/">Back to home</ButtonLink>}
          <Button onClick={() => window.print()} variant="outline" className={action + " border-border"}>Print / Save PDF</Button>
        </div>

        <section className={panel}>
          <h2 className="font-heading text-[21px] font-bold md:text-2xl md:leading-[1.45]">A smooth arrival starts here.</h2>
          <p className="text-[15px] text-text-muted">
            Check the arrival instructions for {booking.propertyName} and bring a valid photo ID.
          </p>
        </section>
      </div>
    </div>
  );
}
