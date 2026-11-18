import { destinations } from "../../data/booking";
import CardGrid from "../card-grid/CardGrid";
import SectionTitle from "../section-title/SectionTitle";

export default function Destinations() {
  return (
    <section id="destinations" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle>Somewhere you&apos;ll love</SectionTitle>
        <p className="mt-2 text-sm text-text-muted">Old favorites. New discoveries. Where will you go next?</p>
        <CardGrid>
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
        </CardGrid>
      </div>
    </section>
  );
}
