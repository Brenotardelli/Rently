import { useSearchParams } from "react-router-dom";
import DestinationList from "../../components/destinations/destinationsList/DestinationList";
import HeroSection from "../../components/heroSection/HeroSection";
import MembershipBanner from "../../components/membershipBanner/MembershipBanner";
import Stays from "../../components/stays/Stays";

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get("destination")?.trim() ?? "";

  function handleSearch(term: string) {
    const nextParams = new URLSearchParams(searchParams);

    if (!term) {
      if (nextParams.has("destination")) {
        nextParams.delete("destination");
        setSearchParams(nextParams);
      }
      return;
    }

    nextParams.set("destination", term);
    setSearchParams(nextParams);
    document.querySelector("#destinations")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div id="top" className="bg-surface text-navy-900">
      <HeroSection searchTerm={searchTerm} onSearch={handleSearch} />
      <DestinationList searchTerm={searchTerm} />
      <Stays />
      <MembershipBanner />
    </div>
  );
}
