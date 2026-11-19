function Actions() {
  return (
    <div className="hidden items-center gap-5 md:flex">
      <a
        href="/signin"
        className="text-base font-semibold text-navy-900 transition-colors hover:text-brand-600"
      >
        Sign in
      </a>
      <a
        href="/register"
        className="rounded-md text-base  bg-navy-900 px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-600"
      >
        Register
      </a>
    </div>
  );
}

export default Actions;
