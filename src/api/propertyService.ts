import type { Destination } from "../types/destination";
import type { PropertyApi } from "../types/propertyApi";
import { api } from "./api";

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

export async function getPropertyById(id: string): Promise<PropertyApi> {
  const { data } = await api.get<PropertyApi>(`/properties/${id}`);
  return data;
}

export async function getFeaturedDestinations(): Promise<Destination[]> {
  const { data } = await api.get<Destination[]>("/destinations", {
    params: {
      featured: "eq.true",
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
