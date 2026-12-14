import { useSearchParams } from "react-router-dom";
import SearchForm from "../../components/searchForm/SearchForm";

export default function HomeSearchForm({ searchTerm }: { searchTerm: string }) {
  const [searchParams, setSearchParams] = useSearchParams();

  function handleSearch(term: string) {
    const next = new URLSearchParams(searchParams);
    if (!term) {
      if (!next.has("destination")) return;
      next.delete("destination");
    } else {
      next.set("destination", term);
    }

    setSearchParams(next);

    if (term) {
      document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return <SearchForm searchTerm={searchTerm} onSearch={handleSearch} />;
}
