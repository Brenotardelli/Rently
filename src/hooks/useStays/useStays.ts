import { useQuery } from "@tanstack/react-query";
import { getProperties } from "../../api/propertyService";

export function useStays(enabled = true) {
  return useQuery({
    queryKey: ["properties", "all"],
    queryFn: getProperties,
    enabled,
  });
}
