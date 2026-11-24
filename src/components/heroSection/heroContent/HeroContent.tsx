export default function HeroContent() {
  return (
    <div className="max-w-xl">
      <p className="mb-4 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-accent-400 sm:text-xs">Less ordinary. More you.</p>
      <h1 className="max-w-lg text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Find your place. Make it yours.</h1>
      <p className="mt-4 max-w-md text-sm leading-6 text-white/75 sm:text-base">
        Discover unique stays, beautiful spaces, and unforgettable destinations. Your next getaway starts with Rently.
      </p>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/80">
        <span>Handpicked stays</span>
        <span>Flexible bookings</span>
      </div>
    </div>
  );
}
