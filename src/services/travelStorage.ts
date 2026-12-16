import { parseTravelData, type TravelData } from "./trips";

const storageKey = (userId: string) => `rently:travel:v1:${userId}`;
const changeEvent = "rently:travel";

export function subscribeToTravelData(refresh: () => void) {
  window.addEventListener(changeEvent, refresh);
  window.addEventListener("storage", refresh);
  return () => {
    window.removeEventListener(changeEvent, refresh);
    window.removeEventListener("storage", refresh);
  };
}

export function readTravelData(userId: string) {
  return localStorage.getItem(storageKey(userId));
}

export function updateTravelData<T>(userId: string, change: (data: TravelData) => T) {
  const data = parseTravelData(readTravelData(userId));
  const result = change(data);
  localStorage.setItem(storageKey(userId), JSON.stringify(data));
  window.dispatchEvent(new Event(changeEvent));
  return result;
}
