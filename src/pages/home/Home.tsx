import DestinationList from "../../components/destinations/destinationsList/DestinationList";
import HeroSection from "../../components/heroSection/HeroSection";
import MembershipBanner from "../../components/membershipBanner/MembershipBanner";
import Stays from "../../components/stays/Stays";

export default function Home() {
  function handleSearch() {
    document.querySelector("#stays")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div id="top" className="bg-surface text-navy-900">
      <HeroSection onSearch={handleSearch} />
      <DestinationList />
      <Stays />
      <MembershipBanner />
    </div>
  );
}
