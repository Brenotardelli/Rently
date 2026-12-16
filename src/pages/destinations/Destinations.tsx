import DestinationGrid from "../../components/destinations/DestinationGrid";
import { useNameFilter } from "../../components/searchForm/useNameFilter";
import ListingPage from "../../components/layout/ListingPage";
import { useDestinations } from "../../hooks/useDestinations/useDestinations";

export default function Destinations() {
  const { data: destinations = [], status, refetch } = useDestinations();

  const results = useNameFilter(destinations, "destination");

  return (
    <ListingPage title="Destinations" searchType="destination" status={status} isEmpty={!results.length} onRetry={() => refetch()}>
      <DestinationGrid destinations={results} />
    </ListingPage>
  );
}
