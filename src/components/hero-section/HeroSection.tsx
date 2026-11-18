import SearchForm from "../search-form/SearchForm";

interface HeroSectionProps {
  onSearch: (destination: string) => void;
}

export default function HeroSection({ onSearch }: HeroSectionProps) {
  return (
    <section className="bg-navy-900 text-white">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-14 lg:px-8">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10">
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

          <figure className="min-w-0">
            <img
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=90"
              alt="Sunlit Algarve villa with a pool overlooking the ocean"
              className="aspect-4/3 w-full rounded-lg object-cover"
            />
            <figcaption className="mt-2 text-[0.6rem] uppercase tracking-[0.08em] text-white/60">
              The Algarve, Portugal <span className="px-1">|</span> Your next chapter
            </figcaption>
          </figure>
        </div>

        <SearchForm onSearch={onSearch} />
        <p className="mt-4 text-[0.65rem] text-white/65">Over 20,000 handpicked stays. One place to find yours.</p>
      </div>
    </section>
  );
}
