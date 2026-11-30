import { useQuery } from "@tanstack/react-query";
import { getFeaturedProperties } from "../../api/propertyService";

export function useFeaturedProperties() {
  return useQuery({
    queryKey: ["properties", "featured"],
    queryFn: getFeaturedProperties,
  });
}
