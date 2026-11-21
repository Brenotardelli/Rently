export default function MembershipBanner() {
  return (
    <section id="deals" className="px-4 pb-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-lg bg-brand-100 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="text-[0.65rem] font-bold uppercase tracking-widest text-brand-600">More perks. More possibilities.</p>
          <h2 className="mt-2 text-lg font-semibold">Your next escape, with a little extra.</h2>
          <p className="mt-2 text-sm text-text-muted">Join Rently and unlock member-only savings on selected stays.</p>
        </div>

        <a
          href="/register"
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-md bg-navy-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
        >
          Become a member
        </a>
      </div>
    </section>
  );
}
