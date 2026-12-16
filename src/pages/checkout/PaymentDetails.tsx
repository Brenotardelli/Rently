import { LuCreditCard, LuShieldCheck } from "react-icons/lu";
import { Input } from "../../components/ui/form/FormField";
import { panel, title } from "./checkoutStyles";

export default function PaymentDetails() {
  return (
    <fieldset disabled aria-labelledby="payment-heading" aria-describedby="payment-preview" className={panel}>
      <h2 id="payment-heading" className={title}>
        02&ensp;A secure way to pay
      </h2>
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
