import { useEffect } from "react";
import { LuCheck } from "react-icons/lu";
import Button from "../../components/ui/button/Button";
import check from "./check.svg";
import hotelPhoto from "./hotel-avenida-palace.jpg";

const panel = "grid gap-5 rounded-2xl bg-card p-5 ring-1 ring-inset ring-border md:gap-6 md:p-8";
const action = "w-full rounded-xl! px-4! py-4! font-heading font-bold! leading-[normal] disabled:cursor-default sm:w-[248px]";

const tripDetails = [
  { label: "Check-in", value: "Jun 12, 2027", time: "From 3:00 PM" },
  { label: "Check-out", value: "Jun 15, 2027", time: "Until 12:00 PM" },
  { label: "Length of stay", value: "3 nights" },
  { label: "Total paid", value: "€555 EUR" },
];

function ConfirmedStay() {
  return (
    <section aria-labelledby="confirmed-hotel" className={panel}>
      <div className="grid gap-1 rounded-xl bg-[#e4f0ea] p-4 md:grid-cols-2 md:gap-6">
        <p className="font-heading text-[15px] font-bold text-[#12816d]">
          CONFIRMED · Reference: <span className="whitespace-nowrap">RNT-270612-0842</span>
        </p>
        <p className="text-xs leading-[1.45] text-text-muted">Keep this reference for your trip.</p>
      </div>

      <div className="grid items-start gap-4 md:grid-cols-[248px_1fr] md:gap-6">
        <img src={hotelPhoto} alt="" className="h-44 w-full rounded-xl object-cover" />
        <div className="grid gap-2 md:gap-3">
          <h2 id="confirmed-hotel" className="font-heading text-[22px] font-bold md:text-[28px]">Hotel Avenida Palace</h2>
          <p className="text-sm leading-[1.45] text-text-muted">Rua 1º de Dezembro 123, Lisbon, Portugal</p>
          <p className="text-[15px]">Classic Double Room · Breakfast included</p>
          <p className="text-sm leading-[1.45] text-text-muted">Lead guest: Alex Morgan · 2 adults</p>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-4 rounded-xl bg-surface p-4 md:grid-cols-4 md:gap-6 md:p-6">
        {tripDetails.map(({ label, value, time }) => (
          <div key={label}>
            <dt className="text-[10px] uppercase text-text-muted">{label}</dt>
            <dd className="mt-2 font-heading text-[14px] font-bold sm:text-[16px]">
              {value}
              {time && <span className="block">{time}</span>}
            </dd>
          </div>
        ))}
      </dl>
      <p className="flex items-center gap-1 text-sm leading-[1.45] text-[#12816d]">
        <LuCheck size={14} aria-hidden="true" /> Free cancellation until Jun 9, 2027
      </p>
    </section>
  );
}

export default function BookingConfirmation() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-surface px-4 font-body leading-[1.45] text-navy-900 [--color-surface:#f4f6f5] [--color-text-muted:#52645e] sm:px-8">
      <div className="mx-auto grid max-w-[960px] gap-6 py-10 md:gap-8 md:py-16">
        <header className="grid justify-items-center gap-3 text-center md:gap-4">
          <div className="rounded-full bg-[#dcefe7] p-5">
            <img src={check} alt="" />
          </div>
          <h1 className="font-heading text-[28px] font-bold md:text-[40px]">Your booking is confirmed!</h1>
          <p className="text-text-muted">Lisbon is calling, Alex. Your next chapter starts on June 12.</p>
          <p className="text-sm leading-[1.45] text-text-muted">We’ve sent your confirmation to alex.morgan@email.com.</p>
        </header>

        <ConfirmedStay />

        <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
          <Button disabled className={action + " bg-[#16a085]!"}>View My Booking</Button>
          <Button disabled variant="outline" className={action + " border-border"}>Download confirmation</Button>
        </div>

        <section className={panel}>
          <h2 className="font-heading text-[21px] font-bold md:text-2xl md:leading-[1.45]">A smooth arrival starts here.</h2>
          <p className="text-[15px] text-text-muted">
            Bring a valid photo ID and the card used for this booking. Check-in starts at 3:00 PM. Have a question? Our support team is here 24/7.
          </p>
        </section>
      </div>
    </div>
  );
}
