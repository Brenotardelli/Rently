import DestinationGrid from "../../components/destinations/DestinationGrid";
import ListingPage from "../../components/layout/ListingPage";
import { useDestinations } from "../../hooks/useDestinations/useDestinations";

export default function Destinations() {
  const { data: destinations = [], status, refetch } = useDestinations();

  return (
    <ListingPage title="Destinations" status={status} isEmpty={!destinations.length} onRetry={() => refetch()}>
      <DestinationGrid destinations={destinations} />
    </ListingPage>
  );
}
