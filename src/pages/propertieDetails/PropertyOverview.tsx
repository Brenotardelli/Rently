import type { IconType } from "react-icons";
import { LuBedDouble, LuCheck, LuCoffee, LuShieldCheck, LuWifi } from "react-icons/lu";
import type { PropertyDetailsApi } from "../../types/propertyApi";

const amenityIcons: Record<string, IconType> = {
  wifi: LuWifi,
  coffee: LuCoffee,
  "bed-double": LuBedDouble,
  "shield-check": LuShieldCheck,
};
const amenityOrder: Record<string, number> = { wifi: 1, breakfast: 2, room_service: 3, reception: 4 };

export default function PropertyOverview({ property }: { property: PropertyDetailsApi }) {
  const amenities = [...property.amenities]
    .sort((a, b) => (amenityOrder[a.code] ?? 5) - (amenityOrder[b.code] ?? 5))
    .slice(0, 4);

  return (
    <section id="property-overview" className="space-y-8 scroll-mt-24">
      <h2 className="font-heading text-[28px] font-bold">{property.headline}</h2>
      <p className="text-base text-text-muted">{property.description}</p>
      {amenities.length > 0 && (
        <ul aria-label="What this place offers" className="grid grid-cols-2 gap-6 rounded-2xl bg-card p-6 sm:grid-cols-4">
          {amenities.map(({ code, icon, name }) => {
            const Icon = amenityIcons[icon] ?? LuCheck;
            return (
              <li key={code} className="flex flex-col gap-3 text-[13px]">
                <Icon size={24} aria-hidden="true" />
                {name}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
