import { useState } from "react";
import { LuUserPlus } from "react-icons/lu";
import AccountForm from "../../components/account/AccountForm";
import AccountLayout from "../../components/account/AccountLayout";
import { useRegister } from "../../hooks/useRegister/useRegister";
import type { RegisterData, RegisterErrors } from "../../types/auth";
import RegisterInput from "./RegisterInput";
import { registrationErrorMessage, validateRegistration } from "./registerValidation";

export default function Register() {
  const registration = useRegister();
  const [registerErrors, setRegisterErrors] = useState<RegisterErrors>({});

  function handleRegister(event: React.SubmitEvent<HTMLFormElement>) {
    if (registration.isPending) return;
    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("firstName") ?? "").trim();
    const lastName = String(formData.get("lastName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    const userData: RegisterData = { firstName, lastName, email, password };
    const errors = validateRegistration(userData, confirmPassword, event.currentTarget);
    setRegisterErrors(errors);

    const firstError = Object.keys(errors)[0];
    if (firstError) {
      registration.reset();
      const field = event.currentTarget.elements.namedItem(firstError);
      if (field instanceof HTMLInputElement) field.focus();
      return;
    }

    registration.mutate(userData);
  }

  if (registration.isSuccess && !registration.data.session) {
    return (
      <AccountLayout
        title="Check your email"
        description="If your address is eligible, you’ll receive a link to confirm your account. Check your spam folder too."
        prompt={{ text: "Already confirmed?", link: "Sign in", to: "/signin" }}
      >
        <button type="button" className="justify-self-center text-brand-600 underline" onClick={() => registration.reset()}>
          Use another email address
        </button>
      </AccountLayout>
    );
  }

  return (
    <AccountLayout
      title="Become a RENTLY member"
      description="Create an account to save your favourite stays and manage your bookings in one place."
      prompt={{ text: "Already a member?", link: "Sign in", to: "/signin" }}
    >
      <AccountForm
        onSubmit={handleRegister}
        noValidate
        isPending={registration.isPending}
        titleId="create-account-title"
        title="Create your account"
        description="Tell us a little about yourself to get started."
        submitLabel={registration.isPending ? "Creating account…" : "Create account"}
        submitIcon={LuUserPlus}
        note="This is a demo. Trips and favorites sync across devices when you sign in."
      >
        {registration.error && (
          <p role="alert" className="text-sm text-red-700">{registrationErrorMessage(registration.error)}</p>
        )}
        <fieldset disabled={registration.isPending} className="grid min-w-0 gap-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <RegisterInput
              label="First name" name="firstName" autoComplete="given-name"
              placeholder="Enter your first name" error={registerErrors.firstName}
            />
            <RegisterInput
              label="Last name" name="lastName" autoComplete="family-name"
              placeholder="Enter your last name" error={registerErrors.lastName}
            />
          </div>
          <RegisterInput
            label="Email address" name="email" type="email" autoComplete="email"
            placeholder="Enter your email address" error={registerErrors.email}
          />
          <RegisterInput
            label="Password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="Create a password"
            minLength={8}
            aria-describedby="registration-password-hint"
            error={registerErrors.password}
          />
          <RegisterInput
            label="Confirm password" name="confirmPassword" type="password" autoComplete="new-password"
            placeholder="Re-enter your password" error={registerErrors.confirmPassword}
          />
          <p id="registration-password-hint" className="text-sm text-text-muted">
            Use at least 8 characters for your password.
          </p>
        </fieldset>
      </AccountForm>
    </AccountLayout>
  );
}
