import { useQuery } from "@tanstack/react-query";
import { searchDestinations } from "../../api/propertyService";

export function useSearchDestinations(term: string) {
  const searchTerm = term.trim();
  return useQuery({
    queryKey: ["destinations", "search", searchTerm],
    queryFn: () => searchDestinations(searchTerm),
    enabled: Boolean(searchTerm),
  });
}
