import { LuCreditCard, LuShieldCheck } from "react-icons/lu";
import Button from "../../components/ui/button/Button";
import { Input } from "../../components/ui/form/FormField";
import type { StayDates } from "../../hooks/useStayDates/useStayDates";
import type { PropertyDetailsApi } from "../../types/propertyApi";
import { formatPrice } from "../../utils/formatPrice";
import { getStayTotal } from "../../utils/stay";

const panel = "grid min-w-0 gap-4 rounded-2xl border border-border bg-card p-5 lg:gap-6 lg:p-8";
const title = "font-heading text-[22px] font-bold lg:text-2xl lg:leading-[1.45]";
const pair = "grid gap-4 sm:grid-cols-2";

function GuestDetails() {
  return (
    <fieldset aria-labelledby="guest-heading" className={panel}>
      <h2 id="guest-heading" className={title}>01&ensp;Who’s checking in?</h2>
      <p className="hidden text-sm text-text-muted lg:block">Enter the details of the lead guest.</p>
      <div className={pair}>
        <Input label="First name" name="firstName" autoComplete="given-name" required />
        <Input label="Last name" name="lastName" autoComplete="family-name" required />
      </div>
      <Input label="Email address" name="email" type="email" autoComplete="email" required />
      <p className="hidden text-xs text-text-muted lg:block">Your confirmation will be sent to this address.</p>
      <div className={pair}>
        <Input label="Phone number" name="phone" type="tel" autoComplete="tel" required />
        <Input label="Country / region" name="country" autoComplete="country-name" required />
      </div>
      <Input label="Special requests (optional)" name="specialRequests" />
      <p className="text-xs text-text-muted lg:hidden">We’ll email your confirmation here.</p>
    </fieldset>
  );
}

function PaymentDetails() {
  return (
    <fieldset aria-labelledby="payment-heading" aria-describedby="payment-preview" className={panel}>
      <h2 id="payment-heading" className={title}>02&ensp;A secure way to pay</h2>
      <div className="text-sm lg:flex lg:items-start lg:gap-4 lg:rounded-xl lg:bg-[#f4f6f5] lg:p-4">
        <LuCreditCard size={24} aria-hidden="true" className="hidden shrink-0 lg:block" />
        <p className="flex-1 lg:font-heading lg:text-[15px] lg:font-bold">Credit or debit card</p>
        <p className="flex-1 lg:text-xs lg:text-text-muted">VISA&ensp; Mastercard&ensp; AMEX</p>
      </div>
      <p id="payment-preview" className="flex items-start gap-3 text-xs text-text-muted lg:text-[13px]">
        <LuShieldCheck size={24} aria-hidden="true" className="shrink-0 text-navy-900" />
        Preview only. Use test data, never real card details. No payment or booking will be made.
      </p>
      <Input label="Cardholder name" autoComplete="off" required />
      <Input label="Card number" inputMode="numeric" autoComplete="off" required />
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <Input label="Expiration date (MM/YY)" autoComplete="off" required />
        <Input label="Security code" type="password" inputMode="numeric" autoComplete="off" required />
      </div>
    </fieldset>
  );
}

interface CheckoutFieldsProps {
  property: PropertyDetailsApi;
  stay: StayDates;
}

export default function CheckoutFields({ property, stay }: CheckoutFieldsProps) {
  const total = getStayTotal(property.price_per_night, stay.nights);

  return (
    <div className="grid min-w-0 gap-5 lg:col-start-1 lg:row-start-1 lg:gap-6">
      <GuestDetails />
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
        <p className="text-xs text-text-muted">
          By confirming, you agree to RENTLY’s Terms of service, Privacy policy, and the property’s booking conditions.
        </p>
        <Button disabled className="w-full rounded-xl px-4! py-4 font-heading font-bold leading-[normal]">
          Confirm Booking{!stay.error && ` · ${formatPrice(total)}`}
        </Button>
      </section>
    </div>
  );
}
