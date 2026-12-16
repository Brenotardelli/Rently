import { LuCreditCard, LuShieldCheck } from "react-icons/lu";
import Input from "../../components/ui/form/Input";
import { panel, title } from "./checkoutStyles";

export default function PaymentDetails() {
  function handleInput(event: React.SyntheticEvent<HTMLFieldSetElement>) {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;

    input.setCustomValidity("");
    if (input.id === "cardNumber") {
      input.value = input.value.replace(/[^0-9 -]/g, "");
    }
    if (input.id === "securityCode") {
      input.value = input.value.replace(/\D/g, "").slice(0, 3);
    }
    if (input.id === "expiry") {
      const digits = input.value.replace(/\D/g, "");
      input.value = digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
    }
  }

  return (
    <fieldset onInput={handleInput} aria-labelledby="payment-heading" aria-describedby="card-hint" className={panel}>
      <h2 id="payment-heading" className={title}>
        02&ensp;Payment details
      </h2>
      <div className="text-sm lg:flex lg:items-start lg:gap-4 lg:rounded-xl lg:bg-[#f4f6f5] lg:p-4">
        <LuCreditCard size={24} aria-hidden="true" className="hidden shrink-0 lg:block" />
        <p className="flex-1 lg:font-heading lg:text-[15px] lg:font-bold">Credit or debit card</p>
      </div>
      <p id="card-hint" className="flex items-center gap-2 text-xs text-text-muted">
        <LuShieldCheck size={24} aria-hidden="true" className="shrink-0 text-navy-900" />
        Use test card details only.
      </p>
      <Input id="cardholder" label="Cardholder name" placeholder="Alex Morgan" autoComplete="off" required />
      <Input
        id="cardNumber"
        label="Card number"
        placeholder="1234 5678 9012 3456"
        inputMode="numeric"
        autoComplete="off"
        required
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <Input id="expiry" placeholder="MM/YY" inputMode="numeric" label="Expiration date (MM/YY)" autoComplete="off" required />
        <Input id="securityCode" placeholder="123" label="Security code" type="password" inputMode="numeric" autoComplete="off" required />
      </div>
    </fieldset>
  );
}
