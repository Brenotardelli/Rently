import type { Destination } from "./destination";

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

export interface PropertyDetailsApi extends PropertyApi {
  destination: Pick<Destination, "name" | "country" | "slug"> | null;
  property_images: { image_url: string; alt: string }[];
  amenities: { code: string; name: string; icon: string }[];
  reviews: { guest_name: string; guest_country: string; comment: string; stayed_at: string }[];
  rooms: {
    id: number;
    max_guests: number;
    name: string;
    price_per_night: number;
    breakfast_included: boolean;
    cancellation_deadline: string | null;
  }[];
}
