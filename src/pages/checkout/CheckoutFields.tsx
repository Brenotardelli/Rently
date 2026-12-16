import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/button/Button";
import type { StayDates } from "../../hooks/useStayDates/useStayDates";
import type { PropertyDetailsApi } from "../../types/propertyApi";
import { formatPrice } from "../../utils/formatPrice";
import { getStayTotal } from "../../utils/stay";
import GuestDetails, { type GuestErrors } from "./GuestDetails";
import PaymentDetails from "./PaymentDetails";
import { panel } from "./checkoutStyles";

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
  const navigate = useNavigate();
  const [guestErrors, setGuestErrors] = useState<GuestErrors>({});
  const total = getStayTotal(property.price_per_night, stay.nights);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (stay.error) return;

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
    }

    setGuestErrors(errors);

    const firstError = Object.keys(errors)[0];
    if (firstError) {
      const field = event.currentTarget.elements.namedItem(firstError);
      if (field instanceof HTMLInputElement) field.focus();
      return;
    }

    void navigate("/booking-confirmation");
  }

  return (
    <form onSubmit={handleSubmit} className="grid min-w-0 gap-5 lg:col-start-1 lg:row-start-1 lg:gap-6">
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
        <p className="text-xs text-text-muted">By confirming, you agree to RENTLY’s Terms of service, Privacy policy, and the property’s booking conditions.</p>
        <Button disabled={Boolean(stay.error)} type="submit" className="w-full rounded-xl px-4! py-4 font-heading font-bold leading-[normal]">
          Confirm Booking{!stay.error && ` · ${formatPrice(total)}`}
        </Button>
      </section>
    </form>
  );
}
