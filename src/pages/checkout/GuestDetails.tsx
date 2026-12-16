import { Input } from "../../components/ui/form/FormField";
import { panel, title } from "./checkoutStyles";

export interface GuestErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  country?: string;
}

interface GuestDetailsProps {
  errors: GuestErrors;
}

const pair = "grid gap-4 sm:grid-cols-2";

interface GuestInputProps {
  name: keyof GuestErrors;
  label: string;
  autoComplete: string;
  type?: "text" | "tel";
  error?: string;
}

function GuestInput({ error, ...field }: GuestInputProps) {
  const errorId = `guest-${field.name}-error`;

  return (
    <div className="grid content-start gap-1">
      <Input {...field} required aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} />
      {error && (
        <p id={errorId} role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default function GuestDetails({ errors }: GuestDetailsProps) {
  return (
    <fieldset aria-labelledby="guest-heading" className={panel}>
      <h2 id="guest-heading" className={title}>
        01&ensp;Who’s checking in?
      </h2>
      <p className="hidden text-sm text-text-muted lg:block">Enter the details of the lead guest.</p>
      <div className={pair}>
        <GuestInput label="First name" name="firstName" autoComplete="given-name" error={errors.firstName} />
        <GuestInput label="Last name" name="lastName" autoComplete="family-name" error={errors.lastName} />
      </div>
      <Input label="Email address" name="email" type="email" autoComplete="email" required />
      <p className="hidden text-xs text-text-muted lg:block">Your confirmation will be sent to this address.</p>
      <div className={pair}>
        <GuestInput label="Phone number" name="phone" type="tel" autoComplete="tel" error={errors.phone} />
        <Input label="Country / region" name="country" autoComplete="country-name" required />
      </div>
      <Input label="Special requests (optional)" name="specialRequests" />
      <p className="text-xs text-text-muted lg:hidden">We’ll email your confirmation here.</p>
    </fieldset>
  );
}
