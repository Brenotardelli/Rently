import { LuMenu, LuX } from "react-icons/lu";
import Button from "../../ui/button/Button";
import type { MobileButtonMenuProps } from "./MobileButtonMenu.types";

export default function MobileButtonMenu({ open, onToggle }: MobileButtonMenuProps) {
  const Icon = open ? LuX : LuMenu;

  return (
    <Button variant="menu" size="md" className="px-3 py-0 md:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={onToggle}>
      <Icon size={18} aria-hidden="true" />
      Menu
    </Button>
  );
}
