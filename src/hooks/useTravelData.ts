import { useMemo, useSyncExternalStore } from "react";
import { readTravelData, subscribeToTravelData } from "../services/travelStorage";
import { parseTravelData } from "../services/trips";
import { useAuth } from "./useAuth/useAuth";

export function useTravelData() {
  const { user } = useAuth();
  const raw = useSyncExternalStore(subscribeToTravelData, () => {
    try {
      return user ? readTravelData(user.id) : null;
    } catch {
      return undefined;
    }
  });

  return useMemo(() => {
    try {
      if (raw !== undefined) return parseTravelData(raw);
    } catch {
      // Preserve malformed records instead of silently overwriting them.
    }
    return null;
  }, [raw]);
}
