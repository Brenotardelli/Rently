import { LuHeart } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth/useAuth";
import { useTravelData, useTravelMutation } from "../../hooks/useTravelData";
import { saveFavorite } from "../../api/travelService";

interface FavoriteButtonProps {
  property: { id: number; name: string };
  showLabel?: boolean;
}

export default function FavoriteButton({ property, showLabel }: FavoriteButtonProps) {
  const { user, loading } = useAuth();
  const { data, isPending, isError } = useTravelData();
  const navigate = useNavigate();
  const favorite = useTravelMutation((owner, next: boolean) => saveFavorite(owner, property.id, next));
  const saved = data?.favorites.includes(property.id) ?? false;

  function toggle() {
    if (!user) {
      void navigate("/signin");
      return;
    }
    favorite.mutate(!saved);
  }

  return (
    <div className={showLabel ? "self-start" : "absolute top-3 right-3 z-10"}>
      <button type="button" disabled={loading || favorite.isPending || Boolean(user && (isPending || !data))} onClick={toggle} aria-pressed={saved}
        aria-label={user ? `${saved ? "Remove from favorites" : "Save this stay"} · ${property.name}` : `Sign in to save ${property.name}`}
        className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 bg-white text-navy-900 shadow-sm hover:text-brand-600 ${showLabel ? "rounded-xl border border-border px-6 py-3 font-semibold" : "rounded-full"}`}>
        <LuHeart size={20} aria-hidden="true" fill={saved ? "currentColor" : "none"} />
        {showLabel && (saved ? "Saved" : "Save this stay")}
      </button>
      {(favorite.isError || (user && isError)) && <p role="alert" className="rounded bg-white p-2 text-xs text-red-700">Couldn’t sync favorites. Please try again.</p>}
    </div>
  );
}
