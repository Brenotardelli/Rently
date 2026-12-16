import { useSearchParams } from "react-router-dom";
import { addDays, getNights, isCalendarDate, localToday } from "../../utils/stay";

export function useStayDates() {
  const [params, setParams] = useSearchParams();
  const today = localToday();
  const hasDates = params.has("checkin") || params.has("checkout");
  const checkIn = hasDates ? (params.get("checkin") ?? "") : addDays(today, 1);
  const checkOut = hasDates ? (params.get("checkout") ?? "") : addDays(checkIn, 3);
  const nights = getNights(checkIn, checkOut);
  const requestedGuests = params.get("guests") ?? "";
  const guests = /^[1-4]$/.test(requestedGuests) ? requestedGuests : "2";
  const bookingParams = new URLSearchParams({ checkin: checkIn, checkout: checkOut, guests });

  function changeDate(field: "checkin" | "checkout", value: string) {
    const next = new URLSearchParams(params);
    next.set("checkin", field === "checkin" ? value : checkIn);
    next.set("checkout", field === "checkout" ? value : checkOut);
    setParams(next, { replace: true, preventScrollReset: true });
  }

  function changeGuests(value: string) {
    const next = new URLSearchParams(params);
    next.set("guests", value);
    setParams(next, { replace: true, preventScrollReset: true });
  }

  let error = "";
  if (!isCalendarDate(checkIn) || !isCalendarDate(checkOut)) error = "Choose both dates for your stay.";
  else if (checkIn < today) error = "Choose today or a later check-in date.";
  else if (!nights) error = "Check-out must be after check-in.";

  return {
    today,
    checkIn,
    checkOut,
    nights,
    error,
    changeDate,
    changeGuests,
    guests,
    minCheckOut: addDays(isCalendarDate(checkIn) && checkIn >= today ? checkIn : today, 1),
    search: bookingParams.toString(),
  };
}

export type StayDates = ReturnType<typeof useStayDates>;
