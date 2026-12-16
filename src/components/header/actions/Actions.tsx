import SignOutButton from "../../account/SignOutButton";
import { useAuth } from "../../../hooks/useAuth/useAuth";
import { LuUserRound, LuLogIn, LuUserPlus } from "react-icons/lu";
import { Link } from "react-router-dom";
import type { HeaderLinksProps } from "../Header.types";

const linkClass = "inline-flex items-center justify-center gap-2 font-semibold transition-colors";

export default function Actions({ mobile, onNavigate }: HeaderLinksProps) {
  const { user, loading } = useAuth();
  if (loading) return <div aria-hidden="true" className="hidden md:block md:w-48" />;
  if (user) {
    return (
      <div className={mobile ? "mt-4 flex justify-between" : "hidden items-center gap-5 md:flex"}>
        <Link to="/dashboard" onClick={onNavigate} className={linkClass}>
          <LuUserRound aria-hidden="true" />
          <span className="max-w-32 truncate">{String(user.user_metadata.first_name || "Dashboard")}</span>
        </Link>
        <SignOutButton onNavigate={onNavigate} />
      </div>
    );
  }
  return (
    <div className={mobile ? "mt-4 grid grid-cols-2 gap-3" : "hidden items-center gap-5 md:flex"}>
      <Link
        to="/signin"
        onClick={onNavigate}
        className={`${linkClass} text-navy-900 hover:text-brand-600 ${mobile ? "min-h-11 rounded-md border border-border-light text-sm" : "text-base"}`}
      >
        <LuLogIn size={18} aria-hidden="true" />
        Sign in
      </Link>
      <Link
        to="/register"
        onClick={onNavigate}
        className={`${linkClass} rounded-md bg-navy-900 text-white hover:bg-brand-600 ${mobile ? "min-h-11 text-sm" : "px-5 py-3 text-base"}`}
      >
        <LuUserPlus size={18} aria-hidden="true" />
        Register
      </Link>
    </div>
  );
}
