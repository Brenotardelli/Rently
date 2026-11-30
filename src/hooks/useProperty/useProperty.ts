import { useQuery } from "@tanstack/react-query";
import { getPropertyById } from "../../api/propertyService";

export function useProperty(id: string) {
  return useQuery({
    queryKey: ["properties", id],
    queryFn: () => getPropertyById(id),
    enabled: Boolean(id),
  });
}
