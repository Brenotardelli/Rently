export default function Footer() {
  return (
    <footer className="bg-navy-900 px-4 py-9 text-white sm:px-6 sm:py-11 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          <a href="#top" className="text-lg font-bold">
            RENTLY
          </a>
          <p className="mt-2 text-xs text-white/65">Find your place. Make it yours.</p>
        </div>
        <div>
          <h2 className="text-xs font-semibold">Explore</h2>
          <a href="#stays" className="mt-3 block text-xs text-white/65 hover:text-white">
            Stays
          </a>
          <a href="#destinations" className="mt-2 block text-xs text-white/65 hover:text-white">
            Destinations
          </a>
          <a href="#deals" className="mt-2 block text-xs text-white/65 hover:text-white">
            Travel inspiration
          </a>
        </div>
        <div>
          <h2 className="text-xs font-semibold">Help</h2>
          <a href="mailto:support@rently.example" className="mt-3 block text-xs text-white/65 hover:text-white">
            Customer support
          </a>
          <a href="mailto:support@rently.example" className="mt-2 block text-xs text-white/65 hover:text-white">
            Your bookings
          </a>
          <a href="mailto:support@rently.example" className="mt-2 block text-xs text-white/65 hover:text-white">
            Cancellation options
          </a>
        </div>
        <div>
          <h2 className="text-xs font-semibold">About</h2>
          <a href="#top" className="mt-3 block text-xs text-white/65 hover:text-white">
            Our story
          </a>
          <a href="/register" className="mt-2 block text-xs text-white/65 hover:text-white">
            List your property
          </a>
          <a href="mailto:careers@rently.example" className="mt-2 block text-xs text-white/65 hover:text-white">
            Careers
          </a>
        </div>
      </div>
      <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-2 border-t border-white/15 pt-4 text-[0.65rem] text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 RENTLY. All rights reserved.</p>
        <p>
          Privacy policy <span className="px-2">·</span> Terms of service
        </p>
        <p>
          English (UK) <span className="px-1">·</span> EUR
        </p>
      </div>
    </footer>
  );
}
