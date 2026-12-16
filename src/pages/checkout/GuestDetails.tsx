import { useAuth } from "../../hooks/useAuth/useAuth";
import Input from "../../components/ui/form/Input";
import { panel, title } from "./checkoutStyles";
import GuestInput from "./GuestInput";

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

export default function GuestDetails({ errors }: GuestDetailsProps) {
  const { user } = useAuth();
  return (
    <fieldset aria-labelledby="guest-heading" className={panel}>
      <h2 id="guest-heading" className={title}>
        01&ensp;Who’s checking in?
      </h2>
      <p className="hidden text-sm text-text-muted lg:block">Enter the details of the lead guest.</p>
      <div className={pair}>
        <GuestInput label="First name" name="firstName" defaultValue={user?.user_metadata.first_name} placeholder="Alex" autoComplete="given-name" error={errors.firstName} />
        <GuestInput label="Last name" name="lastName" defaultValue={user?.user_metadata.last_name} placeholder="Morgan" autoComplete="family-name" error={errors.lastName} />
      </div>
      <Input label="Email address" name="email" defaultValue={user?.email} placeholder="alex@example.com" type="email" autoComplete="email" required />
      <p className="text-xs text-text-muted">This address will appear on your confirmation.</p>
      <div className={pair}>
        <GuestInput
          label="Phone number"
          name="phone"
          placeholder="+351 912 345 678"
          type="tel"
          autoComplete="tel"
          error={errors.phone}
          onInput={({ currentTarget }) => {
            currentTarget.value = currentTarget.value.replace(/[^0-9+]|(?!^)\+/g, "");
          }}
        />
        <Input label="Country / region" name="country" pattern=".*\S.*" placeholder="Portugal" autoComplete="country-name" required />
      </div>
      <Input label="Special requests (optional)" name="specialRequests" placeholder="e.g. A quiet room" />
    </fieldset>
  );
}
