type PropertyType = "hotel" | "apartment" | "villa";

export interface PropertyApi {
  id: number;
  destination_id: number;
  slug: string;
  name: string;
  property_type: PropertyType;
  neighborhood: string;
  address: string | null;
  distance_from_center_km: number;
  stars: number | null;
  rating: number;
  rating_label: string;
  review_count: number;
  price_per_night: number;
  currency: string;
  image_url: string;
  headline: string;
  description: string;
  free_cancellation: boolean;
  pay_later: boolean;
  taxes_included: boolean;
  rently_select: boolean;
  featured: boolean;
  display_order: number;
  latitude: number | null;
  longitude: number | null;
  location_description: string | null;
}
