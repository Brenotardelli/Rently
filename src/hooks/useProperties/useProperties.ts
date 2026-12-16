import { useQuery } from "@tanstack/react-query";
import { getPropertiesByDestinationSlug } from "../../api/propertyService";

export function useProperties(destinationSlug: string) {
  return useQuery({
    queryKey: ["properties", "destination", destinationSlug],
    queryFn: () => getPropertiesByDestinationSlug(destinationSlug),
    enabled: Boolean(destinationSlug),
  });
}
