import { parseTravelData, type TravelData } from "./trips.ts";

// One-way upgrade. Never upload another account's data or discard a failed import.
export async function migrateLegacyTravel(owner: string, upload: (owner: string, data: TravelData) => Promise<void>) {
  const key = `rently:travel:v1:${owner}`;
  const raw = localStorage.getItem(key);
  if (raw === null) return;
  await upload(owner, parseTravelData(raw));
  if (localStorage.getItem(key) === raw) localStorage.removeItem(key);
}
