import type { ChangeEvent, SubmitEvent } from "react";
import Button from "../ui/button/Button";

interface SearchFormProps {
  searchTerm: string;
  onSearch: (destination: string) => void;
}

export default function SearchForm({ searchTerm, onSearch }: SearchFormProps) {
  function onLocationChange(event: ChangeEvent<HTMLInputElement>) {
    if (event.currentTarget.value === "") {
      onSearch("");
    }
  }

  function handleSearch(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onSearch(String(formData.get("destination") ?? "").trim());
  }

  return (
    <form
      onSubmit={handleSearch}
      className="mt-6 grid gap-1 rounded-lg bg-white p-2 text-navy-900 shadow-lg sm:mt-8 sm:grid-cols-2 sm:gap-0 sm:p-3 lg:grid-cols-[1.25fr_1fr_1fr_1.15fr_auto] lg:items-end"
    >
      <label className="flex min-w-0 flex-col gap-1 px-3 py-2">
        <span className="text-[0.65rem] font-semibold text-text-muted">Where to?</span>
        <input
          defaultValue={searchTerm}
          onChange={onLocationChange}
          name="destination"
          type="search"
          placeholder="City or destination"
          className="h-7 w-full min-w-0 border-0 bg-transparent text-sm outline-none placeholder:text-text-muted/70"
        />
      </label>
      <label className="flex min-w-0 flex-col gap-1 border-t border-border px-3 py-2 sm:border-t-0 sm:border-l">
        <span className="text-[0.65rem] font-semibold text-text-muted">Check-in</span>
        <input name="checkin" type="date" className="h-7 w-full min-w-0 border-0 bg-transparent text-sm outline-none" />
      </label>
      <label className="flex min-w-0 flex-col gap-1 border-t border-border px-3 py-2 sm:border-l sm:border-t-0">
        <span className="text-[0.65rem] font-semibold text-text-muted">Check-out</span>
        <input name="checkout" type="date" className="h-7 w-full min-w-0 border-0 bg-transparent text-sm outline-none" />
      </label>
      <label className="flex min-w-0 flex-col gap-1 border-t border-border px-3 py-2 sm:border-l sm:border-t-0">
        <span className="text-[0.65rem] font-semibold text-text-muted">Guests</span>
        <select name="guests" defaultValue="2 adults" className="h-7 w-full min-w-0 border-0 bg-transparent text-sm outline-none">
          <option>1 adult</option>
          <option>2 adults</option>
          <option>3 adults</option>
          <option>4 adults</option>
        </select>
      </label>
      <Button type="submit" variant="primary" size="md" className="sm:col-span-2 lg:col-span-1">
        Search
      </Button>
    </form>
  );
}
