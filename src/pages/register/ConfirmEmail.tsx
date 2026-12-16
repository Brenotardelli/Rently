import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../api/supabaseClient";
import ButtonLink from "../../components/ui/button/ButtonLink";

export default function ConfirmEmail() {
  const navigate = useNavigate();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const hasError = hash.has("error") || new URLSearchParams(window.location.search).has("error");

    async function checkConfirmation() {
      const { data, error } = await supabase.auth.getSession();
      if (!active) return;
      if (hasError || error || !data.session) {
        setFailed(true);
        return;
      }
      void navigate("/dashboard", { replace: true });
    }

    checkConfirmation().catch(() => {
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, [navigate]);

  return (
    <div className="grid justify-items-center gap-6 bg-surface px-4 py-16 text-center text-navy-900">
      {failed ? (
        <>
          <h1 className="font-heading text-2xl font-bold">We couldn’t verify this link</h1>
          <p role="alert">Open the latest confirmation email or sign in if you already confirmed your account.</p>
          <ButtonLink to="/signin">Sign in</ButtonLink>
        </>
      ) : <p role="status">Checking your confirmation link…</p>}
    </div>
  );
}
