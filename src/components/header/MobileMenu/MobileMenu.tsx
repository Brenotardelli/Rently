function MobileMenu({ setMenuOpen }: { setMenuOpen: (open: boolean) => void }) {
  return (
    <div
      id="mobile-menu"
      className="border-t border-border-light bg-white px-4 pb-5 pt-3 md:hidden"
    >
      <nav aria-label="Mobile navigation" className="flex flex-col">
        {[
          ["Stays", "#stays"],
          ["Destinations", "#destinations"],
          ["Deals", "#deals"],
        ].map(([label, href]) => (
          <a
            key={label}
            href={href}
            onClick={() => setMenuOpen(false)}
            className="border-b border-border-light py-3 text-sm font-medium text-navy-900"
          >
            {label}
          </a>
        ))}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <a
            href="/signin"
            className="flex min-h-11 items-center justify-center rounded-md border border-border-light text-sm font-semibold text-navy-900"
          >
            Sign in
          </a>
          <a
            href="/register"
            className="flex min-h-11 items-center justify-center rounded-md bg-navy-900 text-sm font-semibold text-white"
          >
            Register
          </a>
        </div>
      </nav>
    </div>
  );
}

export default MobileMenu;
