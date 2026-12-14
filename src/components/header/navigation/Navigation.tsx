import { LuBedDouble, LuCompass } from "react-icons/lu";
import { Link } from "react-router-dom";
import type { HeaderLinksProps } from "../Header.types";

export default function Navigation({ mobile, onNavigate }: HeaderLinksProps) {
  const linkClass = `flex items-center gap-2 font-medium text-navy-900 transition-colors hover:text-brand-600 ${
    mobile ? "border-b border-border-light py-3 text-sm" : "text-base"
  }`;

  return (
    <nav
      aria-label={mobile ? "Mobile navigation" : "Main navigation"}
      className={mobile ? "flex flex-col" : "hidden items-center gap-9 md:flex"}
    >
      <Link to="/stays" onClick={onNavigate} className={linkClass}>
        <LuBedDouble size={18} aria-hidden="true" />
        Stays
      </Link>
      <Link to="/destinations" onClick={onNavigate} className={linkClass}>
        <LuCompass size={18} aria-hidden="true" />
        Destinations
      </Link>
    </nav>
  );
}
