import { useParams } from "react-router-dom";
import PropertiesOptions from "./PropertiesOptions";

export default function PropertiesOptionsRoute() {
  const { slug } = useParams<"slug">();

  return <PropertiesOptions slug={slug ?? ""} />;
}
