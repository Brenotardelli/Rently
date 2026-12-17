import { useEffect } from "react";
import ButtonLink from "../../components/ui/button/ButtonLink";
import { useAuth } from "../../hooks/useAuth/useAuth";
import { useTravelData, useTravelMutation } from "../../hooks/useTravelData";
import { groupTrips } from "../../services/trips";
import { cancelStay } from "../../api/travelService";
import { localToday } from "../../utils/stay";
import BookingCard from "./BookingCard";
import DashboardSidebar from "./DashboardSidebar";
import DashboardStats from "./DashboardStats";
import PastStays from "./PastStays";
import SavedStays from "../../components/favorites/SavedStays";

export default function Dashboard() {
  const { user } = useAuth();
  const { data, isPending, isError, refetch } = useTravelData();
  const cancellation = useTravelMutation(cancelStay);
  useEffect(() => {
    if (window.location.hash === "#favorites") document.getElementById("favorites")?.scrollIntoView();
  }, [isPending]);
  if (!user) return null;
  const firstName = String(user.user_metadata.first_name || "");
  const name = [firstName, user.user_metadata.last_name].filter(Boolean).join(" ") || user.email;
  const today = localToday();
  const { upcoming, past, cancelled } = groupTrips(data?.trips ?? [], today);

  function cancel(reference: string) {
    if (cancellation.isPending) return;
    cancellation.mutate(reference, {
      onSuccess: () => document.getElementById("bookings")?.focus({ preventScroll: true }),
    });
  }

  return (
    <div id="top" className="bg-surface px-4 font-body text-navy-900 sm:px-8">
      <div className="mx-auto grid max-w-[1216px] items-start gap-8 py-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10 lg:py-14">
        <DashboardSidebar name={name || "Your account"} year={new Date(user.created_at).getFullYear()} />
        <div className="grid min-w-0 gap-6 sm:gap-8">
          <h1 className="wrap-anywhere font-heading text-[32px] leading-[1.4] font-bold sm:text-[40px]">
            Welcome back{firstName && `, ${firstName}`}.
          </h1>
          <p className="text-text-muted">Your simulated trips and favorites sync across devices.</p>
          {isPending && <p role="status">Loading your trips and favorites…</p>}
          {(isError || data?.importFailed) && (
            <p role="alert">
              {isError ? "Couldn’t refresh your trips and favorites." : "Some older data is still on this device. We couldn’t import it."}{" "}
              <button type="button" className="underline" onClick={() => void refetch()}>Try again</button>
            </p>
          )}
          {cancellation.isPending && <p role="status">Cancelling your stay…</p>}
          {cancellation.isError && <p role="alert">Couldn’t cancel this stay. Check the arrival date and try again.</p>}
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
