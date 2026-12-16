import { useStays } from "../../hooks/useStays/useStays";
import { PropertyList } from "../propertyList/PropertyList";
import Button from "../ui/button/Button";
import ButtonLink from "../ui/button/ButtonLink";

export default function SavedStays({ ids }: { ids: number[] }) {
  const { data = [], isPending, isError, refetch } = useStays(ids.length > 0);

  if (ids.length && isPending) return <p role="status">Loading favorites…</p>;
  if (ids.length && isError) {
    return (
      <div className="mt-4 space-y-3">
        <p role="alert">Couldn’t load your favorites.</p>
        <Button variant="secondary" onClick={() => refetch()}>Try again</Button>
      </div>
    );
  }

  const saved = data.filter((property) => ids.includes(property.id));
  if (saved.length) return <PropertyList properties={saved} />;

  return (
    <div className="mt-4 grid justify-items-start gap-4 rounded-2xl bg-card p-6">
      <p className="text-text-muted" role="status">
        {ids.length ? "These stays are no longer available." : "Use the heart on a stay to save it here."}
      </p>
      <ButtonLink to="/stays">Explore stays</ButtonLink>
    </div>
  );
}
