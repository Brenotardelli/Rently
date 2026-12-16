import { useSearchParams } from "react-router-dom";
import type { SearchType } from "./SearchForm";

function normalizeName(name: string) {
  return name.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

export function useNameFilter<T extends { name: string }>(items: T[], searchType: SearchType) {
  const [params] = useSearchParams();
  const term = normalizeName(params.get(searchType) ?? "");
  return term ? items.filter((item) => normalizeName(item.name).includes(term)) : items;
}
