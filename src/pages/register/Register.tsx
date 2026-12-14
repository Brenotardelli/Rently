import { LuUserPlus } from "react-icons/lu";
import AccountForm from "../../components/account/AccountForm";
import AccountLayout from "../../components/account/AccountLayout";
import { Input } from "../../components/ui/form/FormField";

export default function Register() {
  return (
    <AccountLayout
      title="Become a RENTLY member"
      description="Create an account to save your favourite stays and manage your bookings in one place."
      prompt={{ text: "Already a member?", link: "Sign in", to: "/signin" }}
    >
      <AccountForm
        titleId="create-account-title"
        title="Create your account"
        description="Tell us a little about yourself to get started."
        submitLabel="Create account"
        submitIcon={LuUserPlus}
        note="By creating an account, you agree to RENTLY’s Terms of service and Privacy policy."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="First name" name="firstName" autoComplete="given-name" placeholder="Enter your first name" required />
          <Input label="Last name" name="lastName" autoComplete="family-name" placeholder="Enter your last name" required />
        </div>
        <Input label="Email address" name="email" type="email" autoComplete="email" placeholder="Enter your email address" required />
        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="Create a password"
          minLength={8}
          aria-describedby="registration-password-hint"
          required
        />
        <Input label="Confirm password" name="confirmPassword" type="password" autoComplete="new-password" placeholder="Re-enter your password" required />
        <p id="registration-password-hint" className="text-sm text-text-muted">
          Use at least 8 characters for your password.
        </p>
      </AccountForm>
    </AccountLayout>
  );
}
