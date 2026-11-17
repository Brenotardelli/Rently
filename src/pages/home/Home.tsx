import { useState, type FormEvent } from "react";

const destinations = [
  {
    name: "Lisbon",
    description: "Sunlit streets & soulful stays",
    image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=900&q=85",
    alt: "Colorful historic buildings on a Lisbon hillside",
  },
  {
    name: "Porto",
    description: "Riverside charm, reimagined",
    image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=900&q=85&sat=-35",
    alt: "Historic Portuguese city streets beside the river",
  },
  {
    name: "The Algarve",
    description: "A little closer to the ocean",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85",
    alt: "A sunlit coastal villa with a swimming pool",
  },
];

const stays = [
  {
    name: "Hotel Avenida Palace",
    location: "Lisbon · Baixa district",
    rating: "9.4 Exceptional · 1,284 reviews",
    price: "€185",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85",
    alt: "Elegant hotel bedroom with warm natural light",
  },
  {
    name: "The Yeatman",
    location: "Porto · Vila Nova de Gaia",
    rating: "9.5 Exceptional · 946 reviews",
    price: "€240",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
    alt: "Refined hotel suite with a city view",
  },
  {
    name: "Casa do Mar",
    location: "Algarve · Lagos",
    rating: "9.2 Wonderful · 682 reviews",
    price: "€165",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    alt: "Bright modern villa opening onto an outdoor terrace",
  },
];

export default function Home() {
  const [destination, setDestination] = useState("");

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setDestination(String(formData.get("destination") ?? "").trim());
    document.querySelector("#stays")?.scrollIntoView({ behavior: "smooth" });
  }

  const matchingStays = destination ? stays.filter((stay) => stay.location.toLowerCase().includes(destination.toLowerCase())) : stays;

  return (
    <main id="top" className="bg-surface text-navy-900">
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

          <form
            onSubmit={handleSearch}
            className="mt-6 grid gap-1 rounded-lg bg-white p-2 text-navy-900 shadow-lg sm:mt-8 sm:grid-cols-2 sm:gap-0 sm:p-3 lg:grid-cols-[1.25fr_1fr_1fr_1.15fr_auto] lg:items-end"
          >
            <label className="flex min-w-0 flex-col gap-1 px-3 py-2">
              <span className="text-[0.65rem] font-semibold text-text-muted">Where to?</span>
              <input
                name="destination"
                type="search"
                placeholder="City or destination"
                className="h-7 w-full min-w-0 border-0 bg-transparent text-sm outline-none placeholder:text-text-muted/70"
              />
            </label>
            <label className="flex min-w-0 flex-col gap-1 border-t border-border px-3 py-2 sm:border-t-0 sm:border-l">
              <span className="text-[0.65rem] font-semibold text-text-muted">Check-in</span>
              <input name="checkin" type="date" className="h-7 w-full min-w-0 border-0 bg-transparent text-sm outline-none" />
            </label>
            <label className="flex min-w-0 flex-col gap-1 border-t border-border px-3 py-2 sm:border-l sm:border-t-0">
              <span className="text-[0.65rem] font-semibold text-text-muted">Check-out</span>
              <input name="checkout" type="date" className="h-7 w-full min-w-0 border-0 bg-transparent text-sm outline-none" />
            </label>
            <label className="flex min-w-0 flex-col gap-1 border-t border-border px-3 py-2 sm:border-l sm:border-t-0">
              <span className="text-[0.65rem] font-semibold text-text-muted">Guests</span>
              <select name="guests" defaultValue="2 adults" className="h-7 w-full min-w-0 border-0 bg-transparent text-sm outline-none">
                <option>1 adult</option>
                <option>2 adults</option>
                <option>2 adults</option>
                <option>4 adults</option>
              </select>
            </label>
            <button
              type="submit"
              className="min-h-11 rounded-md bg-brand-500 px-7 text-sm font-semibold text-white transition-colors hover:bg-brand-600 sm:col-span-2 lg:col-span-1"
            >
              Search
            </button>
          </form>
          <p className="mt-4 text-[0.65rem] text-white/65">Over 20,000 handpicked stays. One place to find yours.</p>
        </div>
      </section>

      <section id="destinations" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Somewhere you&apos;ll love</h2>
          <p className="mt-2 text-sm text-text-muted">Old favorites. New discoveries. Where will you go next?</p>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((place) => (
              <a key={place.name} href="#stays" className="group min-w-0">
                <img
                  src={place.image}
                  alt={place.alt}
                  loading="lazy"
                  className="aspect-4/2.5 w-full rounded-md object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <h3 className="mt-3 text-base font-semibold">{place.name}</h3>
                <p className="mt-1 text-xs text-text-muted">{place.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="stays" className="scroll-mt-6 px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Good places. Great memories.</h2>
          <p className="mt-2 text-sm text-text-muted">A few of our most-loved stays, chosen for the way they make you feel.</p>
          {destination && (
            <p role="status" className="mt-4 text-sm text-brand-600">
              Stays matching “{destination}”
            </p>
          )}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matchingStays.length > 0 ? (
              matchingStays.map((stay) => (
                <article key={stay.name} className="overflow-hidden rounded-lg bg-white shadow-card">
                  <img src={stay.image} alt={stay.alt} loading="lazy" className="aspect-video w-full object-cover" />
                  <div className="flex items-end justify-between gap-4 p-4">
                    <div>
                      <p className="text-[0.65rem] font-medium text-brand-600">{stay.rating}</p>
                      <h3 className="mt-2 text-base font-semibold">{stay.name}</h3>
                      <p className="mt-1 text-xs text-text-muted">{stay.location}</p>
                      <p className="mt-3 text-sm font-semibold">
                        {stay.price} <span className="font-normal text-text-muted">/ night</span>
                      </p>
                    </div>
                    <button type="button" className="shrink-0 rounded-md bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-600">
                      Book Now
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <p className="text-sm text-text-muted">No featured stays found. Try Lisbon, Porto, or Algarve.</p>
            )}
          </div>
        </div>
      </section>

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

      <footer className="bg-navy-900 px-4 py-9 text-white sm:px-6 sm:py-11 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <a href="#top" className="text-lg font-bold">
              RENTLY
            </a>
            <p className="mt-2 text-xs text-white/65">Find your place. Make it yours.</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold">Explore</h2>
            <a href="#stays" className="mt-3 block text-xs text-white/65 hover:text-white">
              Stays
            </a>
            <a href="#destinations" className="mt-2 block text-xs text-white/65 hover:text-white">
              Destinations
            </a>
            <a href="#deals" className="mt-2 block text-xs text-white/65 hover:text-white">
              Travel inspiration
            </a>
          </div>
          <div>
            <h2 className="text-xs font-semibold">Help</h2>
            <a href="mailto:support@rently.example" className="mt-3 block text-xs text-white/65 hover:text-white">
              Customer support
            </a>
            <a href="mailto:support@rently.example" className="mt-2 block text-xs text-white/65 hover:text-white">
              Your bookings
            </a>
            <a href="mailto:support@rently.example" className="mt-2 block text-xs text-white/65 hover:text-white">
              Cancellation options
            </a>
          </div>
          <div>
            <h2 className="text-xs font-semibold">About</h2>
            <a href="#top" className="mt-3 block text-xs text-white/65 hover:text-white">
              Our story
            </a>
            <a href="/register" className="mt-2 block text-xs text-white/65 hover:text-white">
              List your property
            </a>
            <a href="mailto:careers@rently.example" className="mt-2 block text-xs text-white/65 hover:text-white">
              Careers
            </a>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-2 border-t border-white/15 pt-4 text-[0.65rem] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 RENTLY. All rights reserved.</p>
          <p>
            Privacy policy <span className="px-2">·</span> Terms of service
          </p>
          <p>
            English (UK) <span className="px-1">·</span> EUR
          </p>
        </div>
      </footer>
    </main>
  );
}
