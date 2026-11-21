import type { MobileButtonMenuProps } from "./MobileButtonMenu.types";

export default function MobileButtonMenu({ open, setMenuOpen }: MobileButtonMenuProps) {
  return (
    <button
      type="button"
      className="flex min-h-11 items-center gap-2 rounded-md border border-border-light px-3 text-sm font-semibold text-navy-900 md:hidden"
      aria-expanded={open}
      aria-controls="mobile-menu"
      onClick={() => setMenuOpen((open) => !open)}
    >
      <span className="flex w-4 flex-col gap-0.75" aria-hidden="true">
        <span className="h-0.5 w-full rounded bg-current" />
        <span className="h-0.5 w-full rounded bg-current" />
        <span className="h-0.5 w-full rounded bg-current" />
      </span>
      Menu
    </button>
  );
}
