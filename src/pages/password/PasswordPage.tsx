import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { LuKeyRound } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { requestPasswordReset, updatePassword } from "../../api/authService";
import AccountForm from "../../components/account/AccountForm";
import AccountLayout from "../../components/account/AccountLayout";
import Input from "../../components/ui/form/Input";
import ButtonLink from "../../components/ui/button/ButtonLink";
import { useAuth } from "../../hooks/useAuth/useAuth";

export default function PasswordPage({ reset = false }: { reset?: boolean }) {
  const { loading, user, recovery } = useAuth();
  const navigate = useNavigate();
  const [mismatch, setMismatch] = useState(false);
  const mutation = useMutation({
    mutationFn: reset ? updatePassword : requestPasswordReset,
    gcTime: 0,
    retry: false,
    onSuccess: () => {
      if (reset) void navigate("/dashboard", { replace: true });
    },
  });

  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    if (mutation.isPending) return;
    const values = new FormData(event.currentTarget);
    const password = String(values.get("password") ?? "");
    const invalid = reset && password !== values.get("confirm");
    setMismatch(invalid);
    if (!invalid) mutation.mutate(reset ? password : String(values.get("email") ?? "").trim());
  }

  if (loading) return <p role="status" className="p-12 text-center">Checking your link…</p>;
  const title = reset ? "Choose a new password" : "Reset your password";
  return (
    <AccountLayout title={title} description="Use your RENTLY account email." prompt={{ text: "Remember your password?", link: "Sign in", to: "/signin" }}>
      {reset && (!user || !recovery) ? (
        <div className="grid justify-items-center gap-4">
          <p role="alert">This reset link is invalid or expired.</p>
          <ButtonLink to="/forgot-password">Request another link</ButtonLink>
        </div>
      ) : mutation.isSuccess ? (
        <p role="status" className="text-center">If an account exists, check your inbox for the reset link.</p>
      ) : (
        <AccountForm titleId="password-heading" title={reset ? "New password" : "Account email"}
          description={reset ? "Use at least 8 characters." : "We’ll send a link to reset your password."}
          submitIcon={LuKeyRound} submitLabel={mutation.isPending ? "Please wait…" : reset ? "Update password" : "Send link"}
          isPending={mutation.isPending} onSubmit={submit}>
          {reset ? (
            <>
              <Input required label="Password" name="password" type="password" minLength={8} autoComplete="new-password" />
              <Input required label="Confirm password" name="confirm" type="password" autoComplete="new-password" />
            </>
          ) : <Input required label="Email address" name="email" type="email" autoComplete="email" />}
          {(mismatch || mutation.error) && <p role="alert" className="text-red-700">{mismatch ? "Passwords do not match." : "Couldn’t complete your request. Please try again later."}</p>}
        </AccountForm>
      )}
    </AccountLayout>
  );
}
