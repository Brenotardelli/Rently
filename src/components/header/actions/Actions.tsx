import { LuLogIn, LuUserPlus } from "react-icons/lu";
import { Link } from "react-router-dom";
import type { HeaderLinksProps } from "../Header.types";

const linkClass = "inline-flex items-center justify-center gap-2 font-semibold transition-colors";

export default function Actions({ mobile, onNavigate }: HeaderLinksProps) {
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
