import ListingPage from "../../components/layout/ListingPage";
import { PropertyList } from "../../components/propertyList/PropertyList";
import { useStays } from "../../hooks/useStays/useStays";

export default function StaysPage() {
  const { data: properties = [], status, refetch } = useStays();

  return (
    <ListingPage title="Stays" status={status} isEmpty={!properties.length} onRetry={() => refetch()}>
      <PropertyList properties={properties} />
    </ListingPage>
  );
}
