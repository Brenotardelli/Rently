import { useSearchParams } from "react-router-dom";

export function useBookingSearch() {
  const [params] = useSearchParams();
  const booking = new URLSearchParams();
  for (const key of ["checkin", "checkout", "guests"]) {
    const value = params.get(key);
    if (value) booking.set(key, value);
  }
  return booking.toString();
}
