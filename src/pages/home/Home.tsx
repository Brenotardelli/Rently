import { useAuth } from "../../hooks/useAuth/useAuth";
import { useSearchParams } from "react-router-dom";
import DestinationList from "../../components/destinations/destinationsList/DestinationList";
import HeroSection from "../../components/heroSection/HeroSection";
import MembershipBanner from "../../components/membershipBanner/MembershipBanner";
import Stays from "../../components/stays/Stays";
import UrlSearchForm from "../../components/searchForm/UrlSearchForm";

export default function Home() {
  const { user, loading } = useAuth();
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get("destination")?.trim() ?? "";

  return (
    <div id="top" className="bg-surface text-navy-900">
      <HeroSection>
        <div className="mt-6 sm:mt-8">
          <UrlSearchForm scrollTarget="destinations" />
        </div>
      </HeroSection>
      <DestinationList searchTerm={searchTerm} />
      <Stays />
      {!loading && !user && <MembershipBanner />}
    </div>
  );
}
