export interface Property {
  id: string;
  title: string;
  description: string;
  type: string;
  location: {
    city: string;
    country: string;
  };
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  images: string[];
  amenities: string[];
  maxGuests: number;
}
