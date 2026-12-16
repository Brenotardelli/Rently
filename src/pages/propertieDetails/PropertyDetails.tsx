import Button from "../../components/ui/button/Button";
import NotFound from "../NotFound";
import { useParams } from "react-router-dom";
import { useProperty } from "../../hooks/useProperty/useProperty";
import PropertyBookingCard from "./PropertyBookingCard";
import PropertyHeader from "./PropertyHeader";
import PropertyLocation from "./PropertyLocation";
import PropertyOverview from "./PropertyOverview";
import PropertyReviews from "./PropertyReviews";

const detailContainer = "mx-auto w-full max-w-[1280px] px-4 sm:px-8";
const detailSurface = "bg-[#f4f6f5] font-body leading-[1.45] text-navy-900 [--color-brand-500:#16a085] [--color-text-muted:#52645e]";
const photoClass = "aspect-video h-full min-h-0 w-full rounded-2xl object-cover md:aspect-auto";

export default function PropertyDetails() {
  const { id = "" } = useParams();
  const validId = /^[1-9]\d*$/.test(id);
  const { data: property, isPending, isError, refetch } = useProperty(validId ? id : "");

  if (!validId) return <NotFound />;
  if (isPending) return <p role="status" className="p-12 text-center">Loading stay…</p>;
  if (isError) {
    return (
      <div className="grid justify-items-center gap-4 p-12">
        <p role="alert">Couldn’t load this stay.</p>
        <Button onClick={() => refetch()}>Try again</Button>
      </div>
    );
  }
  if (!property) return <NotFound />;

  const photos = [...new Map(property.property_images.map((photo) => [photo.image_url, photo])).values()];
  const mainPhoto = photos[0];
  const sidePhotos = photos.slice(1, 3);

  return (
    <div className={detailSurface}>
      <div className={detailContainer}>
        <PropertyHeader property={property} />

        <section
          aria-label={`Photos of ${property.name}`}
          className={`grid gap-4 md:h-102 md:grid-rows-1 ${sidePhotos.length ? "md:grid-cols-[minmax(0,728fr)_minmax(0,472fr)]" : ""}`}
        >
          <img src={mainPhoto?.image_url || property.image_url} alt={mainPhoto?.alt || property.name} className={photoClass} />
          {sidePhotos.length > 0 && (
            <div className={`grid min-h-0 gap-4 ${sidePhotos.length === 2 ? "grid-cols-2 md:grid-cols-1 md:grid-rows-2" : ""}`}>
              {sidePhotos.map((photo) => (
                <img key={photo.image_url} src={photo.image_url} alt={photo.alt || property.name} className={photoClass} />
              ))}
            </div>
          )}
        </section>

        <div className="grid gap-8 pt-8 pb-16 lg:grid-cols-[minmax(0,768fr)_minmax(0,400fr)] lg:gap-12 lg:pt-10">
          <div className="min-w-0 space-y-8">
            <nav aria-label="Property sections" className="grid grid-cols-3 gap-3 text-sm text-text-muted sm:gap-6">
              <a href="#property-overview" className="font-heading font-bold text-brand-500 hover:underline">Overview</a>
              <a href="#property-reviews" className="hover:underline">Reviews</a>
              <a href="#property-location" className="hover:underline">Location</a>
            </nav>

            <PropertyOverview property={property} />
            <PropertyReviews property={property} />
            <PropertyLocation property={property} />
          </div>

          <PropertyBookingCard property={property} />
        </div>
      </div>
    </div>
  );
}
