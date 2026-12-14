import { useEffect, useRef, type ChangeEvent, type SubmitEvent } from "react";
import { LuSearch } from "react-icons/lu";
import Button from "../ui/button/Button";
import { Input, Select } from "../ui/form/FormField";

interface SearchFormProps {
  searchTerm: string;
  onSearch: (destination: string) => void;
}

export default function SearchForm({ searchTerm, onSearch }: SearchFormProps) {
  const destinationRef = useRef<HTMLInputElement>(null);

  // Keep the draft in sync when the user navigates back or forward.
  useEffect(() => {
    if (destinationRef.current) destinationRef.current.value = searchTerm;
  }, [searchTerm]);

  function handleDestinationChange(event: ChangeEvent<HTMLInputElement>) {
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
      aria-label="Search destinations"
      onSubmit={handleSearch}
      className="mt-6 grid gap-1 rounded-lg bg-white p-2 text-navy-900 shadow-lg sm:mt-8 sm:grid-cols-2 sm:gap-0 sm:p-3 lg:grid-cols-[1.25fr_1fr_1fr_1.15fr_auto] lg:items-end"
    >
      <Input
        ref={destinationRef}
        variant="search"
        label="Where to?"
        name="destination"
        type="search"
        placeholder="City or destination"
        defaultValue={searchTerm}
        onChange={handleDestinationChange}
      />
      <Input variant="search" label="Check-in" name="checkin" type="date" />
      <Input variant="search" label="Check-out" name="checkout" type="date" />
      <Select variant="search" label="Guests" name="guests" defaultValue="2 adults">
        <option>1 adult</option>
        <option>2 adults</option>
        <option>3 adults</option>
        <option>4 adults</option>
      </Select>
      <Button type="submit" variant="primary" size="md" className="sm:col-span-2 lg:col-span-1">
        <LuSearch size={18} aria-hidden="true" />
        Search
      </Button>
    </form>
  );
}
