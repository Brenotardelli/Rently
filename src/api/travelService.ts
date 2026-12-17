import { api } from "./api";
import type { BookingConfirmationData } from "../types/bookingConfirmation";
import { validateTravelData, type TravelData } from "../services/trips";

type TravelOperation = "book_stay" | "cancel_stay" | "save_favorite" | "import_travel" | "travel_data";

async function request<T>(owner: string, operation: TravelOperation, params: object) {
  const { supabase } = await import("./supabaseClient");
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error || !session || session.user.id !== owner) throw new Error("Session changed");
  const { data } = await api.post<T>(`/rpc/${operation}`, params, {
    headers: { Authorization: `Bearer ${session.access_token}` },
    timeout: 15000,
  });
  return data;
}

export async function fetchTravel(owner: string) {
  const data = await request<TravelData>(owner, "travel_data", {});
  return validateTravelData(data);
}

export function importTravel(owner: string, { trips, favorites }: TravelData) {
  return request<void>(owner, "import_travel", {
    p_favorites: favorites,
    p_trips: trips.map(({ reference, propertyId, roomName, checkIn, checkOut, guests, total, currency, cancelled }) =>
      ({ reference, propertyId, roomName, checkIn, checkOut, guests, total, currency, cancelled })),
  });
}

export function bookStay(owner: string, roomId: number, booking: BookingConfirmationData) {
  return request<number>(owner, "book_stay", {
    p_reference: booking.reference, p_room: roomId, p_start: booking.checkIn,
    p_end: booking.checkOut, p_guests: booking.guests, p_total: booking.total,
  });
}

export function cancelStay(owner: string, reference: string) {
  return request<void>(owner, "cancel_stay", { p_reference: reference });
}

export function saveFavorite(owner: string, propertyId: number, saved: boolean) {
  return request<void>(owner, "save_favorite", { p_property: propertyId, p_saved: saved });
}
