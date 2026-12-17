import { useAuth } from "../../hooks/useAuth/useAuth";
import { bookStay } from "../../api/travelService";
import { useTravelMutation } from "../../hooks/useTravelData";
import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../components/ui/button/Button";
import type { StayDates } from "../../hooks/useStayDates/useStayDates";
import type { BookingConfirmationData } from "../../types/bookingConfirmation";
import type { PropertyDetailsApi } from "../../types/propertyApi";
import { formatPrice } from "../../utils/formatPrice";
import { getStayTotal } from "../../utils/stay";
import GuestDetails, { type GuestErrors } from "./GuestDetails";
import PaymentDetails from "./PaymentDetails";
import { panel } from "./checkoutStyles";
import { getCheckoutRoom, getRoomError } from "./getCheckoutRoom";
import { validatePayment } from "./paymentValidation";

interface GuestData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  specialRequests: string;
}

interface CheckoutFieldsProps {
  property: PropertyDetailsApi;
  stay: StayDates;
}

export default function CheckoutFields({ property, stay }: CheckoutFieldsProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const submitted = useRef(false);
  const [guestErrors, setGuestErrors] = useState<GuestErrors>({});
  const total = getStayTotal(property.price_per_night, stay.nights);

  const room = getCheckoutRoom(property);
  const retry = useRef<{ key: string; reference: string } | null>(null);
  const booking = useTravelMutation((owner, details: BookingConfirmationData) => {
    if (!room) throw new Error("Missing room");
    return bookStay(owner, room.id, details);
  });
  const roomError = getRoomError(room, stay.guests);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (stay.error || roomError || submitted.current) return;

    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("firstName") ?? "").trim();
    const lastName = String(formData.get("lastName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const country = String(formData.get("country") ?? "").trim();
    const specialRequests = String(formData.get("specialRequests") ?? "").trim();

    const guestData: GuestData = {
      firstName,
      lastName,
      email,
      phone,
      country,
      specialRequests,
    };

    const errors: GuestErrors = {};

    if (guestData.firstName === "") {
      errors.firstName = "First name is required.";
    }
    if (guestData.lastName === "") {
      errors.lastName = "Last name is required.";
    }
    if (guestData.phone === "") {
      errors.phone = "Phone number is required.";
    } else if (!/^\+?\d{7,15}$/.test(guestData.phone)) {
      errors.phone = "Use 7 to 15 digits with an optional leading +.";
    }

    setGuestErrors(errors);

    const firstError = Object.keys(errors)[0];
    if (firstError) {
      const field = event.currentTarget.elements.namedItem(firstError);
      if (field instanceof HTMLInputElement) field.focus();
      return;
    }

    if (!validatePayment(event.currentTarget)) return;

    submitted.current = true;
    const key = JSON.stringify([room?.id, stay.checkIn, stay.checkOut, stay.guests, total]);
    if (retry.current?.key !== key) {
      const reference = Array.from(crypto.getRandomValues(new Uint8Array(8)), (byte) =>
        byte.toString(16).padStart(2, "0")).join("").toUpperCase();
      retry.current = { key, reference: `RNT-${reference}` };
    }
    const bookingConfirmationData: BookingConfirmationData = {
      reference: retry.current.reference,
      email: guestData.email,
      roomName: room?.name ?? null,
      breakfastIncluded: room?.breakfast_included ?? false,
      freeCancellation: property.free_cancellation,
      propertyId: property.id,
      propertyName: property.name,
      imageUrl: property.property_images[0]?.image_url || property.image_url,
      address: property.address,
      destination: property.destination?.name ?? null,
      firstName: guestData.firstName,
      lastName: guestData.lastName,
      checkIn: stay.checkIn,
      checkOut: stay.checkOut,
      guests: Number(stay.guests),
      nights: stay.nights,
      total,
      currency: property.currency,
    };

    function confirm() {
      void navigate("/booking-confirmation", {
        state: { booking: bookingConfirmationData, owner: user?.id ?? null, saved: Boolean(user) },
        replace: true,
      });
    }

    if (!user) return confirm();
    booking.mutate(bookingConfirmationData, {
      onSuccess: confirm,
      onError: () => { submitted.current = false; },
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid min-w-0 gap-5 lg:col-start-1 lg:row-start-1 lg:gap-6 [&_input]:text-[16px] [&_input]:placeholder:text-[12px] [&_input]:placeholder:opacity-50"
    >
      <GuestDetails errors={guestErrors} />
      <PaymentDetails />
      <section className={panel}>
        <h2 className="font-heading text-[21px] font-bold lg:text-xl">
          <span className="hidden lg:inline">Travel plans can change. That’s okay.</span>
          <span className="lg:hidden">Plans change. That’s okay.</span>
        </h2>
        <p className="text-[13px] text-text-muted lg:text-sm">
          {property.free_cancellation ? "Free cancellation is available. " : ""}
          Check the property’s cancellation policy for the dates of your stay.
        </p>
        <p className="text-xs text-text-muted">Please review your dates and guest details before confirming.</p>
        {roomError && (
          <p role="alert">
            {roomError}{" "}
            <Link className="underline" to={`/properties/${property.id}?${stay.search}#property-booking-title`}>Edit stay</Link>
          </p>
        )}
        {booking.isError && <p role="alert">We couldn’t verify your booking. Check My bookings before trying again.</p>}
        <Button disabled={Boolean(stay.error || roomError || booking.isPending)} type="submit" className="w-full rounded-xl px-4! py-4 font-heading font-bold leading-[normal]">
          {booking.isPending ? "Saving…" : "Confirm Booking"}{!stay.error && ` · ${formatPrice(total)}`}
        </Button>
      </section>
    </form>
  );
}
