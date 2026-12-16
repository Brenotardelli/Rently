import { useSearchParams } from "react-router-dom";
import { isCalendarDate } from "../../utils/stay";
import SearchForm, { type SearchData, type SearchType } from "./SearchForm";

interface UrlSearchFormProps {
  searchType?: SearchType;
  scrollTarget?: string;
}

export default function UrlSearchForm({ searchType = "destination", scrollTarget }: UrlSearchFormProps) {
  const [params, setParams] = useSearchParams();
  const checkin = params.get("checkin") ?? "";
  const checkout = params.get("checkout") ?? "";
  const guests = params.get("guests") ?? "2";

  function clearTerm() {
    if (!params.has(searchType)) return;
    const next = new URLSearchParams(params);
    next.delete("page");
    next.delete(searchType);
    setParams(next, { preventScrollReset: true });
  }

  function handleSearch(data: SearchData) {
    const next = new URLSearchParams(params);
    next.delete("page");
    if (data.term) next.set(searchType, data.term);
    else next.delete(searchType);

    next.set("guests", data.guests);
    if (data.checkin && data.checkout) {
      next.set("checkin", data.checkin);
      next.set("checkout", data.checkout);
    } else {
      next.delete("checkin");
      next.delete("checkout");
    }

    setParams(next, { preventScrollReset: true });
    if (scrollTarget && data.term) {
      document.getElementById(scrollTarget)?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <SearchForm
      key={JSON.stringify([checkin, checkout, guests])}
      searchType={searchType}
      searchTerm={params.get(searchType) ?? ""}
      initialCheckin={isCalendarDate(checkin) ? checkin : ""}
      initialCheckout={isCalendarDate(checkout) ? checkout : ""}
      initialGuests={/^[1-4]$/.test(guests) ? guests : "2"}
      onClear={clearTerm}
      onSearch={handleSearch}
    />
  );
}
