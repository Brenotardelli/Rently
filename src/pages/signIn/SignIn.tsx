import { LuLogIn } from "react-icons/lu";
import AccountForm from "../../components/account/AccountForm";
import AccountLayout from "../../components/account/AccountLayout";
import { Input } from "../../components/ui/form/FormField";

export default function SignIn() {
  return (
    <AccountLayout
      title="Welcome back to RENTLY"
      description="Sign in to manage your bookings and find your next favourite stay."
      prompt={{ text: "New to RENTLY?", link: "Create an account", to: "/register" }}
    >
      <AccountForm
        titleId="sign-in-title"
        title="Sign in to your account"
        description="Enter your details to pick up where you left off."
        submitLabel="Sign in"
        submitIcon={LuLogIn}
      >
        <Input label="Email address" name="email" type="email" autoComplete="username" placeholder="Enter your email address" required />
        <Input label="Password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required />
        <button type="button" disabled className="justify-self-end text-sm text-brand-500">
          Forgot password?
        </button>
      </AccountForm>
    </AccountLayout>
  );
}
