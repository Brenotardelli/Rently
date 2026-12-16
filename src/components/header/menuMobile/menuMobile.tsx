import Actions from "../actions/Actions";
import Navigation from "../navigation/Navigation";
import type { MenuMobileProps } from "./menuMobile.types";

export default function MenuMobile({ onClose }: MenuMobileProps) {
  return (
    <div id="mobile-menu" className="border-t border-border-light bg-white px-4 pb-5 pt-3 md:hidden">
      <Navigation mobile onNavigate={onClose} />
      <Actions mobile onNavigate={onClose} />
    </div>
  );
}
