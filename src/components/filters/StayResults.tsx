import { useSearchParams } from "react-router-dom";
import type { PropertyApi } from "../../types/propertyApi";
import { sortStays } from "../../utils/sortStays";
import { PropertyList } from "../propertyList/PropertyList";
import SearchResultCard from "../searchResultCard/SearchResultCard";
import Button from "../ui/button/Button";
import Select from "../ui/form/Select";

interface StayResultsProps {
  properties: PropertyApi[];
  list?: boolean;
}

export default function StayResults({ properties, list = false }: StayResultsProps) {
  const [params, setParams] = useSearchParams();
  const results = sortStays(properties, params);

  function changeSort(order: string) {
    const next = new URLSearchParams(params);
    next.delete("page");
    if (order) next.set("sort", order);
    else next.delete("sort");
    setParams(next, { preventScrollReset: true });
  }

  function changePage(page: number) {
    const next = new URLSearchParams(params);
    next.set("page", String(page));
    setParams(next, { preventScrollReset: true });
    const count = document.getElementById("stay-count");
    count?.focus();
    count?.scrollIntoView({ block: "start" });
  }

  return (
    <div className="mt-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="scroll-mt-6 text-sm text-text-muted" id="stay-count" tabIndex={-1} role="status">
          {results.total ? `${results.total} ${results.total === 1 ? "stay" : "stays"} · Page ${results.page} of ${results.pages}` : "No stays found. Try changing your search."}
        </p>
        <div className="ml-auto min-w-0 max-w-full">
          <Select variant="inline" name="sort" label="Sort by" value={params.get("sort") ?? ""} onChange={(event) => changeSort(event.currentTarget.value)}>
            <option value="">Recommended</option>
            <option value="low">Lowest price</option>
            <option value="high">Highest price</option>
            <option value="rating">Best rated</option>
          </Select>
        </div>
      </div>
      {list ? <div className="grid gap-6">{results.items.map((property) => <SearchResultCard key={property.id} property={property} />)}</div>
        : <PropertyList properties={results.items} />}
      {results.pages > 1 && (
        <nav aria-label="Results pages" className="mt-6 flex items-center justify-center gap-3">
          <Button size="sm" variant="secondary" disabled={results.page === 1} onClick={() => changePage(results.page - 1)}>Previous</Button>
          <span>{results.page} / {results.pages}</span>
          <Button size="sm" variant="secondary" disabled={results.page === results.pages} onClick={() => changePage(results.page + 1)}>Next</Button>
        </nav>
      )}
    </div>
  );
}
