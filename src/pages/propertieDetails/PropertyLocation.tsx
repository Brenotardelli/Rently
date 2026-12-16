import { LuMapPin } from "react-icons/lu";
import type { PropertyDetailsApi } from "../../types/propertyApi";

export default function PropertyLocation({ property }: { property: PropertyDetailsApi }) {
  return (
    <section id="property-location" className="space-y-8 scroll-mt-24">
      <h2 className="font-heading text-2xl font-bold">Right where you want to be</h2>
      <div className="space-y-3 rounded-2xl bg-[#e5eae1] p-6">
        <div aria-hidden="true" className="relative grid aspect-4/1 place-items-center overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,white_7%,transparent_7%),linear-gradient(white_15%,transparent_15%)] bg-size-[32%_52%] bg-center" />
          <div className="absolute h-[9%] w-full -rotate-20 bg-white" />
          <div className="absolute -right-[6%] h-[150%] w-1/5 rotate-16 bg-[#bedbd9]" />
          <LuMapPin className="relative text-brand-600" size={32} />
        </div>
        <p className="font-heading text-sm font-bold">
          {property.name} · {property.neighborhood}
        </p>
        <p className="text-xs text-text-muted">
          Neighborhood overview{property.location_description && " · " + property.location_description}
        </p>
      </div>
    </section>
  );
}
