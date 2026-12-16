import { useEffect, useState } from "react";
import ButtonLink from "../../components/ui/button/ButtonLink";
import { useAuth } from "../../hooks/useAuth/useAuth";
import { useTravelData } from "../../hooks/useTravelData";
import { groupTrips } from "../../services/trips";
import { updateTravelData } from "../../services/travelStorage";
import { localToday } from "../../utils/stay";
import BookingCard from "./BookingCard";
import DashboardSidebar from "./DashboardSidebar";
import DashboardStats from "./DashboardStats";
import PastStays from "./PastStays";
import SavedStays from "../../components/favorites/SavedStays";

export default function Dashboard() {
  const { user } = useAuth();
  const data = useTravelData();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (window.location.hash === "#favorites") document.getElementById("favorites")?.scrollIntoView();
  }, []);
  if (!user) return null;
  const firstName = String(user.user_metadata.first_name || "");
  const name = [firstName, user.user_metadata.last_name].filter(Boolean).join(" ") || user.email;
  const today = localToday();
  const { upcoming, past, cancelled } = groupTrips(data?.trips ?? [], today);

  function cancel(reference: string) {
    if (!user) return;
    try {
      updateTravelData(user.id, ({ trips }) => {
        const trip = trips.find((item) => item.reference === reference);
        if (trip && trip.checkIn > localToday()) trip.cancelled = true;
      });
      setFailed(false);
      document.getElementById("bookings")?.focus({ preventScroll: true });
    } catch {
      setFailed(true);
    }
  }

  return (
    <div id="top" className="bg-surface px-4 font-body text-navy-900 sm:px-8">
      <div className="mx-auto grid max-w-[1216px] items-start gap-8 py-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10 lg:py-14">
        <DashboardSidebar name={name || "Your account"} year={new Date(user.created_at).getFullYear()} />
        <div className="grid min-w-0 gap-6 sm:gap-8">
          <h1 className="wrap-anywhere font-heading text-[32px] leading-[1.4] font-bold sm:text-[40px]">
            Welcome back{firstName && `, ${firstName}`}.
          </h1>
          <p className="text-text-muted">Your simulated trips and favorites are saved only in this browser.</p>
          {(!data || failed) && <p role="alert">Couldn’t access your saved data. Check your browser storage settings.</p>}
          {data && (
            <>
              <DashboardStats upcoming={upcoming.length} past={past.length} favorites={data.favorites.length} />
              <section id="bookings" tabIndex={-1} aria-label="Upcoming stays" className="grid scroll-mt-6 gap-4">
                <h2 className="font-heading text-2xl font-bold">Your next escape</h2>
                {upcoming.map((trip) => <BookingCard key={trip.reference} trip={trip} onCancel={cancel} />)}
                {!upcoming.length && (
                  <div className="grid justify-items-start gap-4 rounded-2xl bg-card p-6">
                    <p>No upcoming stays yet.</p>
                    <ButtonLink to="/stays">Explore stays</ButtonLink>
                  </div>
                )}
              </section>
              <PastStays title="Places you’ve been" trips={past} />
              <PastStays title="Cancelled stays" trips={cancelled} />
              <section id="favorites">
                <h2 className="font-heading text-2xl font-bold">Saved favorites</h2>
                <SavedStays ids={data.favorites} />
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
