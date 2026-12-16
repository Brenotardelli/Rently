import { useEffect, useRef, useState, type ChangeEvent, type SubmitEvent } from "react";
import { LuSearch } from "react-icons/lu";
import { addDays, localToday } from "../../utils/stay";
import GuestsSelect from "../booking/GuestsSelect";
import Button from "../ui/button/Button";
import { Input } from "../ui/form/FormField";

export type SearchType = "destination" | "hotel";

export interface SearchData {
  term: string;
  checkin: string;
  checkout: string;
  guests: string;
}

interface SearchFormProps {
  searchType: SearchType;
  initialCheckin: string;
  initialCheckout: string;
  initialGuests: string;
  onClear: () => void;
  searchTerm: string;
  onSearch: (searchData: SearchData) => void;
}

export default function SearchForm({ searchType, searchTerm, initialCheckin, initialCheckout, initialGuests, onClear, onSearch }: SearchFormProps) {
  const isHotelSearch = searchType === "hotel";
  const [checkin, setCheckin] = useState(initialCheckin);
  const [checkout, setCheckout] = useState(initialCheckout);
  const [dateError, setDateError] = useState<string>("");
  const termRef = useRef<HTMLInputElement>(null);
  const today = localToday();
  const minCheckOut = addDays(checkin === "" ? today : checkin, 1);
  const hasCheckin = Boolean(checkin);
  const hasCheckout = Boolean(checkout);
  const hasIncompleteDates = hasCheckin !== hasCheckout;

  useEffect(() => {
    if (termRef.current) termRef.current.value = searchTerm;
  }, [searchTerm]);

  function handleTermChange(event: ChangeEvent<HTMLInputElement>) {
    if (event.currentTarget.value === "") {
      onClear();
    }
  }

  function handleSearch(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const term = String(formData.get(searchType) ?? "").trim();
    const guests = String(formData.get("guests") ?? "").trim();
    const searchData = { term, checkin, checkout, guests };

    if (hasIncompleteDates) {
      setDateError("Please select check-in and check-out dates.");
      return;
    }

    setDateError("");

    onSearch(searchData);
  }

  function handleCheckinChange(event: ChangeEvent<HTMLInputElement>) {
    const newCheckin = event.currentTarget.value;
    setCheckin(newCheckin);
    if (checkout !== "" && newCheckin >= checkout) {
      setCheckout(addDays(newCheckin, 1));
    }
    setDateError("");
  }

  function handleCheckoutChange(event: ChangeEvent<HTMLInputElement>) {
    const newCheckout = event.currentTarget.value;
    setCheckout(newCheckout);
    setDateError("");
  }

  return (
    <form
      aria-label={isHotelSearch ? "Search hotels" : "Search destinations"}
      onSubmit={handleSearch}
      className="grid min-w-0 gap-1 rounded-lg bg-white p-2 text-navy-900 shadow-lg sm:grid-cols-2 sm:gap-0 sm:p-3 lg:grid-cols-[1.25fr_1fr_1fr_1.15fr_auto] lg:items-end"
    >
      <Input
        ref={termRef}
        variant="search"
        label={isHotelSearch ? "Hotel" : "Where to?"}
        name={searchType}
        type="search"
        placeholder={isHotelSearch ? "Hotel name" : "City or destination"}
        defaultValue={searchTerm}
        onChange={handleTermChange}
      />
      <Input variant="search" label="Check-in" name="checkin" type="date" min={today} value={checkin} onChange={handleCheckinChange} />
      <Input variant="search" label="Check-out" name="checkout" type="date" min={minCheckOut} value={checkout} onChange={handleCheckoutChange} />
      <GuestsSelect variant="search" label="Guests" defaultValue={initialGuests} />
      <Button type="submit" variant="primary" size="md" className="sm:col-span-2 lg:col-span-1">
        <LuSearch size={18} aria-hidden="true" />
        Search
      </Button>

      {dateError && hasIncompleteDates && (
        <p role="alert" className="col-span-full text-sm text-red-600">
          {dateError}
        </p>
      )}
    </form>
  );
}
