export default function HeroImage() {
  return (
    <figure className="min-w-0">
      <img
        src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=90"
        alt="Sunlit Algarve villa with a pool overlooking the ocean"
        className="aspect-4/3 w-full rounded-lg object-cover"
      />
      <figcaption className="mt-2 text-[0.6rem] uppercase tracking-[0.08em] text-white/60">
        The Algarve, Portugal <span className="px-1">|</span> Your next chapter
      </figcaption>
    </figure>
  );
}
