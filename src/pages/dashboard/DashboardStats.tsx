interface StatsProps {
  upcoming: number;
  past: number;
  favorites: number;
}

export default function DashboardStats({ upcoming, past, favorites }: StatsProps) {
  const stats = [
    { label: upcoming === 1 ? "Upcoming stay" : "Upcoming stays", value: upcoming },
    { label: "Trips taken", value: past },
    { label: "Saved favorites", value: favorites },
  ];

  return (
    <dl className="grid grid-cols-3 gap-2 sm:gap-6">
      {stats.map(({ label, value }) => (
        <div key={label} className="flex flex-col gap-2 rounded-2xl bg-card p-3 sm:p-6">
          <dt className="text-xs text-text-muted">{label}</dt>
          <dd className="order-first font-heading text-2xl font-bold sm:text-[32px]">{String(value).padStart(2, "0")}</dd>
        </div>
      ))}
    </dl>
  );
}
