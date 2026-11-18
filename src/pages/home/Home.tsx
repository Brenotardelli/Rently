import { useState } from "react";
import Destinations from "../../components/destinations/Destinations";
import Footer from "../../components/footer/Footer";
import HeroSection from "../../components/hero-section/HeroSection";
import MembershipBanner from "../../components/membership-banner/MembershipBanner";
import Stays from "../../components/stays/Stays";

export default function Home() {
  const [destination, setDestination] = useState("");

  function handleSearch(searchDestination: string) {
    setDestination(searchDestination);
    document.querySelector("#stays")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main id="top" className="bg-surface text-navy-900">
      <HeroSection onSearch={handleSearch} />
      <Destinations />
      <Stays destination={destination} />
      <MembershipBanner />
      <Footer />
    </main>
  );
}
