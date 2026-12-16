import { LuStar } from "react-icons/lu";

export default function PropertyStars({ count }: { count: number | null }) {
  if (!count) return null;

  return (
    <span className="inline-flex gap-px align-middle" role="img" aria-label={`${count} ${count === 1 ? "star" : "stars"}`}>
      {Array.from({ length: count }, (_, index) => (
        <LuStar key={index} fill="currentColor" aria-hidden="true" />
      ))}
    </span>
  );
}
