import { useAuth } from "../../hooks/useAuth/useAuth";
import { useEffect } from "react";
import { LuCheck } from "react-icons/lu";
import { Link, useParams } from "react-router-dom";
import { useProperty } from "../../hooks/useProperty/useProperty";
import { useStayDates } from "../../hooks/useStayDates/useStayDates";
import CheckoutSummary from "./CheckoutSummary";
import CheckoutFields from "./CheckoutFields";

export default function Checkout() {
  const { id = "" } = useParams();
  const validId = /^[1-9]\d*$/.test(id);
  const { data: property, isPending, isError } = useProperty(validId ? id : "");
  const { user, loading } = useAuth();
  const stay = useStayDates();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (loading || (validId && isPending)) return <p role="status" className="py-16 text-center text-text-muted">Loading your stay...</p>;
  if (!property) {
    return (
      <div className="space-y-4 py-16 text-center text-navy-900">
        <p role="alert">{isError ? "Could not load your stay." : "Property not found."}</p>
        <Link to="/stays" className="text-brand-600 underline">Explore stays</Link>
      </div>
    );
  }

  return (
    <div className="bg-[#f4f6f5] font-body leading-[1.4] text-navy-900 [--color-brand-500:#16a085] [--color-text-muted:#52645e] lg:leading-[1.45]">
      <div className="mx-auto max-w-[1280px] px-6 pb-8 sm:px-8 lg:pb-16">
        <header className="grid gap-5 pt-8 pb-5 lg:gap-6 lg:py-10">
          <ol aria-label="Booking progress" className="flex flex-wrap items-center gap-2 font-heading text-[11px] font-bold text-[#12816d] lg:gap-4 lg:text-[13px]">
            <li>
              <Link to={`/properties/${property.id}?${stay.search}#property-booking-title`} className="hover:underline">
                <LuCheck className="inline" aria-hidden="true" /> <span className="hidden lg:inline">Choose your stay</span><span className="lg:hidden">Stay</span>
              </Link>
            </li>
            <li aria-current="step" className="flex items-center gap-2 before:h-px before:w-3 before:bg-current lg:gap-4 lg:before:w-10">
              <span className="hidden lg:inline">02 Your details</span><span className="lg:hidden">02 Details</span>
            </li>
            <li className="flex items-center gap-2 before:h-px before:w-3 before:bg-current lg:gap-4 lg:before:w-10">
              <span className="hidden lg:inline">03 Confirmation</span><span className="lg:hidden">03 Confirm</span>
            </li>
          </ol>
          <h1 className="font-heading text-[32px] font-bold lg:text-[40px]">
            <span className="hidden lg:inline">You’re one step from </span>
            <span className="block lg:hidden">One step from </span>
            {property.destination?.name ?? property.name}.
          </h1>
          <p className="text-sm text-text-muted lg:text-base">A few details, and we’ll take care of the rest.</p>
        </header>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,768fr)_minmax(360px,416fr)] lg:gap-8">
          <CheckoutSummary property={property} stay={stay} />
          <CheckoutFields key={`${property.id}-${user?.id ?? "guest"}`} property={property} stay={stay} />
        </div>
      </div>
    </div>
  );
}
