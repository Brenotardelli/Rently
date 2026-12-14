import type { Destination } from "../types/destination";
import type { PropertyApi, PropertyDetailsApi } from "../types/propertyApi";
import { api } from "./api";

export async function getDestinations(): Promise<Destination[]> {
  const { data } = await api.get<Destination[]>("/destinations", {
    params: { order: "name.asc,id.asc" },
  });
  return data;
}

export async function getProperties(): Promise<PropertyApi[]> {
  const { data } = await api.get<PropertyApi[]>("/properties", {
    params: { order: "display_order.asc,id.asc" },
  });
  return data;
}

export async function getPropertiesByDestinationId(destinationId: number): Promise<PropertyApi[]> {
  const { data } = await api.get<PropertyApi[]>("/properties", {
    params: {
      destination_id: `eq.${destinationId}`,
    },
  });
  return data;
}

export async function getPropertiesByDestinationSlug(slug: string): Promise<{ destination: Destination; properties: PropertyApi[] }> {
  const destination = await getDestinationBySlug(slug);
  const properties = await getPropertiesByDestinationId(destination.id);
  return { destination, properties };
}

export async function getPropertyById(id: string): Promise<PropertyDetailsApi | null> {
  const { data } = await api.get<PropertyDetailsApi[]>("/properties", {
    params: {
      id: `eq.${id}`,
      select: [
        "*",
        "destination:destinations(name,country,slug)",
        "property_images(image_url,alt)",
        "amenities(code,name,icon)",
        "reviews(guest_name,guest_country,comment,stayed_at)",
        "rooms(name,price_per_night,breakfast_included,cancellation_deadline)",
      ].join(","),
      "property_images.order": "sort_order.asc,id.asc",
      "amenities.order": "id.asc",
      "reviews.order": "stayed_at.desc,id.desc",
      "reviews.limit": 1,
      "rooms.available": "eq.true",
      "rooms.order": "price_per_night.asc,id.asc",
      "rooms.limit": 1,
    },
  });

  return data[0] ?? null;
}

export async function getFeaturedDestinations(): Promise<Destination[]> {
  const { data } = await api.get<Destination[]>("/destinations", {
    params: {
      featured: "eq.true",
      order: "id.asc",
      limit: 3,
    },
  });
  return data;
}

export async function searchDestinations(searchTerm: string): Promise<Destination[]> {
  const term = searchTerm.trim();
  if (!term) {
    return [];
  }
  const { data } = await api.get<Destination[]>("/destinations", {
    params: {
      name: `ilike.%${term}%`,
    },
  });
  return data;
}

export async function getFeaturedProperties(): Promise<PropertyApi[]> {
  const { data } = await api.get<PropertyApi[]>("/properties", {
    params: {
      featured: "eq.true",
      order: "display_order.asc,id.asc",
      limit: 3,
    },
  });
  return data;
}

export async function getDestinationBySlug(slug: string): Promise<Destination> {
  const { data } = await api.get<Destination[]>("/destinations", {
    params: {
      slug: `eq.${slug}`,
    },
  });

  const destination = data[0];

  if (!destination) {
    throw new Error(`Destination "${slug}" was not found.`);
  }

  return destination;
}
