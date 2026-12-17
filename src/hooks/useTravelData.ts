import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchTravel, importTravel } from "../api/travelService";
import { migrateLegacyTravel } from "../services/travelStorage";
import { useAuth } from "./useAuth/useAuth";

export function useTravelData() {
  const { user } = useAuth();
  const owner = user?.id;
  return useQuery({
    queryKey: ["travel", owner],
    enabled: Boolean(owner),
    staleTime: 0,
    refetchOnWindowFocus: true,
    queryFn: async () => {
      if (!owner) throw new Error("Sign in required");
      let importFailed = false;
      try {
        await migrateLegacyTravel(owner, importTravel);
      } catch {
        importFailed = true;
      }
      return { ...await fetchTravel(owner), importFailed };
    },
  });
}

export function useTravelMutation<T, R>(operation: (owner: string, input: T) => Promise<R>) {
  const { user } = useAuth();
  const client = useQueryClient();
  const owner = user?.id;
  return useMutation({
    mutationFn: (input: T) => {
      if (!owner) throw new Error("Sign in required");
      return operation(owner, input);
    },
    retry: false,
    gcTime: 0,
    onSuccess: () => client.invalidateQueries({ queryKey: ["travel", owner] }),
  });
}
