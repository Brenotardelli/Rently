import type { PropertyDetailsApi } from "../../types/propertyApi";

const reviewDate = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const reviewCount = new Intl.NumberFormat("en-GB");

export default function PropertyReviews({ property }: { property: PropertyDetailsApi }) {
  const review = property.reviews[0];

  return (
    <section id="property-reviews" className="space-y-4 rounded-2xl bg-card p-6 scroll-mt-24">
      <h2 className="font-heading text-2xl font-bold">Loved for the little details</h2>
      <p className="font-heading font-bold text-[#12816d]">
        {property.rating} / 10 {"  "}{property.rating_label} · {reviewCount.format(property.review_count)} verified reviews
      </p>
      {review && (
        <figure className="space-y-4 text-text-muted">
          <blockquote>“{review.comment}”</blockquote>
          <figcaption className="text-xs">
            {review.guest_name} · {review.guest_country} · Stayed {reviewDate.format(new Date(review.stayed_at))}
          </figcaption>
        </figure>
      )}
    </section>
  );
}
