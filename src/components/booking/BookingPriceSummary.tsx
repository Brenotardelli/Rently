import { formatPrice } from "../../utils/formatPrice";
import { getStayTotal } from "../../utils/stay";

interface BookingPriceSummaryProps {
  pricePerNight: number;
  nights: number;
  taxesIncluded: boolean;
  variant?: "details" | "checkout";
}

export default function BookingPriceSummary({ pricePerNight, nights, taxesIncluded, variant = "details" }: BookingPriceSummaryProps) {
  const total = formatPrice(getStayTotal(pricePerNight, nights));
  const checkout = variant === "checkout";

  return (
    <dl className={checkout ? "grid text-[13px] lg:gap-6 lg:text-sm" : "grid gap-5 text-sm"}>
      <div className="flex justify-between gap-3 text-[#263238]">
        <dt>{formatPrice(pricePerNight)} × {nights} {nights === 1 ? "night" : "nights"}</dt>
        <dd>{total}</dd>
      </div>
      <div className="flex justify-between gap-3 text-text-muted">
        <dt>Taxes and fees</dt>
        <dd>{taxesIncluded ? "Included" : "Not included"}</dd>
      </div>
      <div className={`flex flex-wrap font-heading font-bold ${checkout ? "mt-4 gap-x-1 text-[23px] lg:mt-0 lg:text-2xl" : "justify-between gap-3 text-xl"}`}>
        <dt>{taxesIncluded ? "Total" : "Total before taxes"}{checkout && " (EUR) ·"}</dt>
        <dd>{total}</dd>
      </div>
    </dl>
  );
}
