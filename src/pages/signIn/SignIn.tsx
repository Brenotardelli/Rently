import { isAuthError } from "@supabase/supabase-js";
import { LuLogIn } from "react-icons/lu";
import { Link } from "react-router-dom";
import AccountForm from "../../components/account/AccountForm";
import AccountLayout from "../../components/account/AccountLayout";
import Input from "../../components/ui/form/Input";
import { useLogin } from "../../hooks/useLogin/useLogin";

function loginErrorMessage(error: Error) {
  if (isAuthError(error)) {
    if (error.status === 429) return "Too many attempts. Please wait a few minutes and try again.";
    if (error.code === "invalid_credentials") return "Incorrect email or password.";
    if (error.code === "email_not_confirmed") return "Please confirm your email before signing in.";
  }
  return "We couldn’t sign you in. Please try again later.";
}

export default function SignIn() {
  const login = useLogin();

  function handleSignIn(event: React.SubmitEvent<HTMLFormElement>) {
    if (login.isPending) return;

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    login.mutate({ email, password });
  }

  return (
    <AccountLayout
      title="Welcome back to RENTLY"
      description="Sign in to manage your bookings and find your next favourite stay."
      prompt={{ text: "New to RENTLY?", link: "Create an account", to: "/register" }}
    >
      <AccountForm
        onSubmit={handleSignIn}
        isPending={login.isPending}
        titleId="sign-in-title"
        title="Sign in to your account"
        description="Enter your details to pick up where you left off."
        submitLabel={login.isPending ? "Signing in…" : "Sign in"}
        submitIcon={LuLogIn}
      >
        {login.error && (
          <p role="alert" className="text-sm text-red-700">{loginErrorMessage(login.error)}</p>
        )}
        <fieldset
          className="grid min-w-0 gap-6"
          disabled={login.isPending}
          onInput={() => { if (login.isError) login.reset(); }}
        >
          <Input label="Email address" name="email" type="email" autoComplete="username" placeholder="Enter your email address" required />
          <Input label="Password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required />
        </fieldset>
        <Link to="/forgot-password" className="justify-self-end text-sm text-brand-500">
          Forgot password?
        </Link>
      </AccountForm>
    </AccountLayout>
  );
}
