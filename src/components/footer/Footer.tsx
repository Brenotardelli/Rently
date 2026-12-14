import FooterLinks from "./FooterLinks";

const support = "mailto:support@rently.example";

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
        <FooterLinks
          title="Explore"
          links={[
            { label: "Stays", href: "#stays" },
            { label: "Destinations", href: "#destinations" },
            { label: "Travel inspiration", href: "#deals" },
          ]}
        />
        <FooterLinks
          title="Help"
          links={[
            { label: "Customer support", href: support },
            { label: "Your bookings", href: support },
            { label: "Cancellation options", href: support },
          ]}
        />
        <FooterLinks
          title="About"
          links={[
            { label: "Our story", href: "#top" },
            { label: "List your property", href: "/register" },
            { label: "Careers", href: "mailto:careers@rently.example" },
          ]}
        />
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
