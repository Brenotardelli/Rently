import { useQuery } from "@tanstack/react-query";
import { getFeaturedDestinations } from "../../api/propertyService";

export function useFeaturedDestinations(enabled = true) {
  return useQuery({
    queryKey: ["destinations", "featured"],
    queryFn: getFeaturedDestinations,
    enabled,
  });
}
