import { useQuery } from "@tanstack/react-query";
import { getFeaturedDestinations } from "../../api/propertyService";

export function useFeaturedDestinations() {
  return useQuery({
    queryKey: ["destinations", "featured"],
    queryFn: getFeaturedDestinations,
  });
}
