import SavedStays from "../../components/favorites/SavedStays";
import ButtonLink from "../../components/ui/button/ButtonLink";
import { useAuth } from "../../hooks/useAuth/useAuth";
import { useTravelData } from "../../hooks/useTravelData";

export default function Favorites() {
  const { user, loading } = useAuth();
  const { data, isPending } = useTravelData();

  return (
    <section aria-labelledby="favorites-title" className="bg-surface px-4 py-12 text-navy-900 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 id="favorites-title" className="mb-6 font-heading text-3xl font-bold sm:text-4xl">Favorites</h1>
        {loading || (user && isPending) ? <p role="status">Checking your session…</p> : !user ? (
          <div className="grid justify-items-start gap-4 rounded-2xl bg-card p-6">
            <p>Sign in to save your favorite stays and see them here.</p>
            <ButtonLink to="/signin" state={{ from: "/favorites" }}>Sign in</ButtonLink>
          </div>
        ) : data ? (
          <SavedStays ids={data.favorites} />
        ) : (
          <p role="alert">Couldn’t load your favorites. Please try again.</p>
        )}
      </div>
    </section>
  );
}
