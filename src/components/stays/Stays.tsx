import { stays } from "../../data/booking";
import CardGrid from "../card-grid/CardGrid";
import SectionTitle from "../section-title/SectionTitle";

interface StaysProps {
  destination: string;
}

export default function Stays({ destination }: StaysProps) {
  const matchingStays = destination ? stays.filter((stay) => stay.location.toLowerCase().includes(destination.toLowerCase())) : stays;

  return (
    <section id="stays" className="scroll-mt-6 px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle>Good places. Great memories.</SectionTitle>
        <p className="mt-2 text-sm text-text-muted">A few of our most-loved stays, chosen for the way they make you feel.</p>
        {destination && (
          <p role="status" className="mt-4 text-sm text-brand-600">
            Stays matching “{destination}”
          </p>
        )}
        <CardGrid>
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
        </CardGrid>
      </div>
    </section>
  );
}
