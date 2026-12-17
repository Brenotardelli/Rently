import type { BookingConfirmationData } from "../types/bookingConfirmation.ts";
import { getNights } from "../utils/stay.ts";

export type Trip = Pick<BookingConfirmationData,
  "reference" | "propertyId" | "propertyName" | "destination" | "imageUrl" |
  "checkIn" | "checkOut" | "guests" | "total" | "currency" | "roomName" | "breakfastIncluded"
> & { cancelled?: boolean };

export interface TravelData {
  trips: Trip[];
  favorites: number[];
}

function isTrip(value: unknown): value is Trip {
  if (!value || typeof value !== "object") return false;
  const trip = value as Trip;
  return typeof trip.reference === "string" && Number.isSafeInteger(trip.propertyId) &&
    typeof trip.propertyName === "string" && typeof trip.imageUrl === "string" &&
    (trip.destination === null || typeof trip.destination === "string") &&
    (trip.roomName === null || typeof trip.roomName === "string") &&
    typeof trip.breakfastIncluded === "boolean" &&
    (trip.cancelled === undefined || typeof trip.cancelled === "boolean") &&
    typeof trip.checkIn === "string" && typeof trip.checkOut === "string" &&
    getNights(trip.checkIn, trip.checkOut) > 0 && Number.isInteger(trip.guests) &&
    trip.guests >= 1 && trip.guests <= 4 && Number.isFinite(trip.total) &&
    typeof trip.currency === "string" && /^[A-Z]{3}$/.test(trip.currency);
}

export function parseTravelData(raw: string | null): TravelData {
  if (raw === null) return { trips: [], favorites: [] };
  return validateTravelData(JSON.parse(raw));
}

export function validateTravelData(value: unknown): TravelData {
  const data = value as Partial<TravelData> | null;
  if (!Array.isArray(data?.trips) || !data.trips.every(isTrip) ||
      !Array.isArray(data.favorites) || !data.favorites.every(Number.isSafeInteger)) {
    throw new Error("Invalid travel data");
  }
  return { trips: data.trips, favorites: data.favorites };
}

export function addTrip(trips: Trip[], booking: BookingConfirmationData) {
  const { reference, propertyId, propertyName, destination, imageUrl, checkIn, checkOut,
    guests, total, currency, roomName, breakfastIncluded } = booking;
  const existing = trips.find((trip) => trip.reference === reference);
  if (existing) return existing;
  const trip = { reference, propertyId, propertyName, destination, imageUrl, checkIn, checkOut,
    guests, total, currency, roomName, breakfastIncluded };
  if (!isTrip(trip)) throw new Error("Invalid booking");
  trips.push(trip);
  return trip;
}

export function getSavedTripStatus(data: TravelData | null, reference: string) {
  if (!data) return "unavailable";
  const trip = data.trips.find((item) => item.reference === reference);
  if (!trip) return "missing";
  return trip.cancelled ? "cancelled" : "confirmed";
}

export function groupTrips(trips: Trip[], today: string) {
  const sorted = [...trips].sort((a, b) => a.checkIn.localeCompare(b.checkIn));
  return {
    upcoming: sorted.filter((trip) => !trip.cancelled && trip.checkOut > today),
    past: sorted.filter((trip) => !trip.cancelled && trip.checkOut <= today).reverse(),
    cancelled: sorted.filter((trip) => trip.cancelled),
  };
}
