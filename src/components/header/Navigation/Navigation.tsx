function Navigation() {
  return (
    <>
      <nav
        aria-label="Main navigation"
        className="hidden items-center gap-9 md:flex"
      >
        <a
          href="#stays"
          className="text-base font-medium text-navy-900 transition-colors hover:text-brand-600"
        >
          Stays
        </a>
        <a
          href="#destinations"
          className="text-base font-medium text-navy-900 transition-colors hover:text-brand-600"
        >
          Destinations
        </a>
        <a
          href="#deals"
          className="text-base  font-medium text-navy-900 transition-colors hover:text-brand-600"
        >
          Deals
        </a>
      </nav>
    </>
  );
}

export default Navigation;
