import { useNameFilter } from "../../components/searchForm/useNameFilter";
import ListingPage from "../../components/layout/ListingPage";
import { PropertyList } from "../../components/propertyList/PropertyList";
import { useStays } from "../../hooks/useStays/useStays";

export default function StaysPage() {
  const { data: properties = [], status, refetch } = useStays();

  const results = useNameFilter(properties, "hotel");

  return (
    <ListingPage title="Stays" searchType="hotel" status={status} isEmpty={!results.length} onRetry={() => refetch()}>
      <PropertyList properties={results} />
    </ListingPage>
  );
}
