import SignOutButton from "../../components/account/SignOutButton";
import { LuBed, LuHeart, LuCalendar, LuShieldCheck } from "react-icons/lu";

const item = "flex min-h-12 items-center gap-3 rounded-lg px-3 hover:bg-surface";

export default function DashboardSidebar({ name, year }: { name: string; year: number }) {
  return (
    <aside className="grid wrap-anywhere gap-4 rounded-2xl bg-card p-4 text-xs text-text-muted sm:p-6 lg:gap-6">
      <p className="font-semibold uppercase">Your Rently</p>
      <h2 className="font-heading text-xl font-bold text-navy-900">{name}</h2>
      <p>Member since {year}</p>
      <nav aria-label="Your Rently" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 lg:gap-6">
        <a href="#top" aria-current="page" className={`${item} bg-[#e4f0ea] font-semibold text-[#116653]`}>
          <LuBed size={24} className="text-navy-900" aria-hidden="true" /> Overview
        </a>
        <a href="#bookings" className={item}>
          <LuCalendar size={24} className="text-navy-900" aria-hidden="true" /> My bookings
        </a>
        <a href="#favorites" className={item}>
          <LuHeart size={24} className="text-navy-900" aria-hidden="true" /> Saved favorites
        </a>
        <a href="/help" className={item}>
          <LuShieldCheck size={24} className="text-navy-900" aria-hidden="true" /> Help &amp; support
        </a>
      </nav>
      <SignOutButton />
    </aside>
  );
}
