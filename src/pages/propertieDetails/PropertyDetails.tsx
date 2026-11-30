import { Link, useParams } from "react-router-dom";
import Footer from "../../components/footer/Footer";
import Button from "../../components/ui/button/Button";
import { useProperty } from "../../hooks/useProperty/useProperty";
import { formatPrice } from "../../utils/formatPrice";

export default function PropertyDetails() {
  const { id } = useParams<{ id: string }>();
  const { data: property, isPending, isError, error, refetch } = useProperty(id ?? "");

  if (!id) {
    return <p className="px-4 py-16 text-center text-text-muted">Invalid property.</p>;
  }

  if (isPending) {
    return (
      <main className="min-h-[60vh] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl animate-pulse space-y-5">
          <div className="h-5 w-32 rounded bg-surface" />
          <div className="h-10 w-2/3 rounded bg-surface" />
          <div className="h-80 rounded-lg bg-surface" />
        </div>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="min-h-[60vh] px-4 py-16 text-center">
        <p className="text-text-muted">{error.message}</p>
        <Button type="button" variant="secondary" size="md" className="mt-5" onClick={() => refetch()}>
          Try again
        </Button>
      </main>
    );
  }

  if (!property) {
    return <p className="px-4 py-16 text-center text-text-muted">Property not found.</p>;
  }

  const images = property.image_url.length > 0 ? [property.image_url] : ["", "", ""];

  return (
    <main className="bg-surface text-navy-900">
      <section className="px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link to="/" className="mb-5 inline-flex text-xs font-medium text-text-muted hover:text-navy-900">
            ← Back to stays
          </Link>

          <header>
            <p className="mb-3 text-[0.65rem] font-bold uppercase tracking-widest text-brand-600">{property.property_type}</p>
            <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">{property.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-text-muted">
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-navy-900">★ {property.rating}</span>
              <span>({property.review_count} reviews)</span>
            </div>
          </header>

          <section aria-label={`Photos of ${property.name}`} className="mt-6 grid gap-3 sm:grid-cols-[2fr_1fr]">
            <img src={images[0]} alt={`${property.name} - main view`} className="aspect-4/3 h-full w-full rounded-lg object-cover sm:min-h-75" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
              {images.slice(1, 3).map((image, index) => (
                <img key={`${property.id}-${index}`} src={image} alt={`${property.name} - view ${index + 2}`} className="aspect-4/3 h-full w-full rounded-lg object-cover" />
              ))}
            </div>
          </section>

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="space-y-8">
              <section>
                <h2 className="text-xl font-semibold tracking-tight text-navy-900">About this property</h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-text-muted">{property.description}</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold tracking-tight text-navy-900">What this place offers</h2>
                <ul className="mt-4 grid gap-3 text-sm text-text-muted sm:grid-cols-2"></ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold tracking-tight text-navy-900">Loved for the little details</h2>
                <div className="mt-4 rounded-lg bg-brand-100 p-5">
                  <p className="text-sm font-bold text-navy-900">{property.rating}/10 Exceptional</p>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-text-muted">
                    An exceptional location and thoughtful comfort, with {property.review_count} verified guest reviews.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-semibold tracking-tight text-navy-900">Right where you want to be</h2>
                <div className="mt-4 min-h-44 rounded-lg border border-border bg-surface p-5">
                  <p className="text-sm font-semibold text-navy-900"></p>
                  <p className="mt-2 text-xs leading-5 text-text-muted">Map preview for the selected neighbourhood.</p>
                </div>
              </section>
            </div>

            <aside className="h-fit rounded-lg border border-border bg-white p-5 shadow-card lg:sticky lg:top-24">
              <p className="text-[0.65rem] font-bold uppercase tracking-widest text-brand-600">Your stay</p>
              <h2 className="mt-2 text-2xl font-semibold text-navy-900">
                {formatPrice(property.price_per_night)} <span className="text-sm font-normal text-text-muted">/ night</span>
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <label className="flex min-w-0 flex-col rounded-md border border-border px-3 py-2">
                  <span className="text-[0.65rem] text-text-muted">Check-in</span>
                  <input type="date" defaultValue="2027-06-12" className="mt-1 w-full border-0 bg-transparent text-xs text-navy-900 outline-none" />
                </label>
                <label className="flex min-w-0 flex-col rounded-md border border-border px-3 py-2">
                  <span className="text-[0.65rem] text-text-muted">Check-out</span>
                  <input type="date" defaultValue="2027-06-16" className="mt-1 w-full border-0 bg-transparent text-xs text-navy-900 outline-none" />
                </label>
              </div>
              <label className="mt-2 flex flex-col rounded-md border border-border px-3 py-2">
                <span className="text-[0.65rem] text-text-muted">Guests</span>
                <select defaultValue="2 adults - 1 room" className="mt-1 border-0 bg-transparent text-sm text-navy-900 outline-none">
                  <option>1 adult - 1 room</option>
                  <option>2 adults - 1 room</option>
                  <option>4 adults - 2 rooms</option>
                </select>
              </label>
              <div className="mt-5 space-y-2 text-sm">
                <div className="flex justify-between text-text-muted">
                  <span>{formatPrice(property.price_per_night)} × 3 nights</span>
                  <span>{formatPrice(property.price_per_night * 3)}</span>
                </div>
                <div className="flex justify-between text-text-muted">
                  <span>Taxes and fees</span>
                  <span>{formatPrice(property.price_per_night * 0.5)}</span>
                </div>
                <div className="flex justify-between border-t border-border pt-3 font-semibold text-navy-900">
                  <span>Total</span>
                  <span>{formatPrice(property.price_per_night * 3.5)}</span>
                </div>
              </div>
              <Button type="button" variant="primary" size="md" className="mt-5 w-full">
                Book Now
              </Button>
              <p className="mt-3 text-center text-[0.65rem] text-text-muted">You won't be charged yet.</p>
            </aside>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
