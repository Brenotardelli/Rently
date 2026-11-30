import Button from "../../ui/button/Button";
import type { MobileButtonMenuProps } from "./MobileButtonMenu.types";

export default function MobileButtonMenu({ open, setMenuOpen }: MobileButtonMenuProps) {
  return (
    <Button variant="menu" size="md" className="px-3 py-0 md:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setMenuOpen((open) => !open)}>
      <span className="flex w-4 flex-col gap-0.75" aria-hidden="true">
        <span className="h-0.5 w-full rounded bg-current" />
        <span className="h-0.5 w-full rounded bg-current" />
        <span className="h-0.5 w-full rounded bg-current" />
      </span>
      Menu
    </Button>
  );
}
