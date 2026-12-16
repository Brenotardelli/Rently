import { useState } from "react";
import { LuLogOut } from "react-icons/lu";
import { useAuth } from "../../hooks/useAuth/useAuth";

export default function SignOutButton({ onNavigate }: { onNavigate?: () => void }) {
  const { signOut } = useAuth();
  const [status, setStatus] = useState<"idle" | "pending" | "error">("idle");

  async function handleSignOut() {
    setStatus("pending");
    try {
      await signOut();
      onNavigate?.();
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  return (
    <button className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-brand-600" type="button"
      onClick={handleSignOut} disabled={status === "pending"}>
      <LuLogOut aria-hidden="true" />
      {status === "error" ? "Retry sign out" : status === "pending" ? "Signing out…" : "Sign out"}
    </button>
  );
}
