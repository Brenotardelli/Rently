import type { StayDates } from "../../hooks/useStayDates/useStayDates";
import { Input } from "../ui/form/FormField";

export default function StayDateFields({ stay }: { stay: StayDates }) {
  return (
    <div className="grid gap-2 min-[380px]:grid-cols-2">
      <Input
        label="Check-in"
        name="checkin"
        type="date"
        min={stay.today}
        value={stay.checkIn}
        onChange={(event) => stay.changeDate("checkin", event.currentTarget.value)}
        aria-describedby={stay.error ? "stay-date-error" : undefined}
        className="min-h-6 text-sm"
      />
      <Input
        label="Check-out"
        name="checkout"
        type="date"
        min={stay.minCheckOut}
        value={stay.checkOut}
        onChange={(event) => stay.changeDate("checkout", event.currentTarget.value)}
        aria-describedby={stay.error ? "stay-date-error" : undefined}
        className="min-h-6 text-sm"
      />
      {stay.error && <p id="stay-date-error" role="alert" className="col-span-full text-sm text-red-700">{stay.error}</p>}
    </div>
  );
}
