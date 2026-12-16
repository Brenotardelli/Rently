import { useQuery } from "@tanstack/react-query";
import { getDestinations } from "../../api/propertyService";

export function useDestinations() {
  return useQuery({
    queryKey: ["destinations", "all"],
    queryFn: getDestinations,
  });
}
