import { LuHeart, LuMapPin } from "react-icons/lu";
import { Link } from "react-router-dom";
import PropertyStars from "../../components/propertyCard/PropertyStars";
import Button from "../../components/ui/button/Button";
import type { PropertyDetailsApi } from "../../types/propertyApi";

export default function PropertyHeader({ property }: { property: PropertyDetailsApi }) {
  const destination = property.destination;
  const hasStars = Boolean(property.stars);

  return (
    <header className="flex flex-col gap-6 py-8">
      <nav aria-label="Breadcrumb" className="text-xs text-text-muted">
        <ol className="flex flex-wrap gap-x-2 gap-y-1">
          <li><Link className="hover:underline" to="/">Home</Link></li>
          {destination && (
            <>
              <li><span aria-hidden="true">/ </span>{destination.country}</li>
              <li>
                <span aria-hidden="true">/ </span>
                <Link className="hover:underline" to={"/destinations/" + destination.slug}>{destination.name}</Link>
              </li>
            </>
          )}
          <li aria-current="page"><span aria-hidden="true">/ </span>{property.name}</li>
        </ol>
      </nav>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          {(hasStars || property.rently_select) && (
            <p className="font-heading text-xs font-bold text-[#94703d]">
              <PropertyStars count={property.stars} />
              {hasStars && property.rently_select && "  ·  "}
              {property.rently_select && "RENTLY SELECT"}
            </p>
          )}
          <h1 className="font-heading text-3xl font-bold sm:text-[40px]">{property.name}</h1>
          <p className="text-sm text-text-muted">
            <LuMapPin className="mr-1 inline" aria-hidden="true" />
            {property.address || property.neighborhood}
            {" · "}{property.distance_from_center_km} km from center
            {" · "}<a href="#property-location" className="hover:underline">Show on map</a>
          </p>
        </div>
        <Button disabled variant="outline" className="self-start rounded-xl border-border py-4 font-heading font-bold leading-normal sm:w-68">
          <LuHeart aria-hidden="true" size={16} />
          Save this stay
        </Button>
      </div>
    </header>
  );
}
