import { useState } from "react";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-20 bg-white">
      <div className="flex h-18 items-center  mx-auto w-full max-w-7xl px-4 justify-between sm:h-20">
        <a href="/" className="text-2xl font-extrabold tracking-[-0.04em] text-navy-900">
          RENTLY<span className="text-brand-500">.</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          <a href="#stays" className="text-base font-medium text-navy-900 transition-colors hover:text-brand-600">
            Stays
          </a>
          <a href="#destinations" className="text-base font-medium text-navy-900 transition-colors hover:text-brand-600">
            Destinations
          </a>
          <a href="#deals" className="text-base  font-medium text-navy-900 transition-colors hover:text-brand-600">
            Deals
          </a>
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a href="/signin" className="text-base font-semibold text-navy-900 transition-colors hover:text-brand-600">
            Sign in
          </a>
          <a href="/register" className="rounded-md text-base  bg-navy-900 px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-600">
            Register
          </a>
        </div>

        <button
          type="button"
          className="flex min-h-11 items-center gap-2 rounded-md border border-border-light px-3 text-sm font-semibold text-navy-900 md:hidden"
          aria-expanded={menuOpen}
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
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-border-light bg-white px-4 pb-5 pt-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {[
              ["Stays", "#stays"],
              ["Destinations", "#destinations"],
              ["Deals", "#deals"],
            ].map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)} className="border-b border-border-light py-3 text-sm font-medium text-navy-900">
                {label}
              </a>
            ))}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <a href="/signin" className="flex min-h-11 items-center justify-center rounded-md border border-border-light text-sm font-semibold text-navy-900">
                Sign in
              </a>
              <a href="/register" className="flex min-h-11 items-center justify-center rounded-md bg-navy-900 text-sm font-semibold text-white">
                Register
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
