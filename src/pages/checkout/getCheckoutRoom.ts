import type { PropertyDetailsApi } from "../../types/propertyApi";

export function getCheckoutRoom(property: PropertyDetailsApi) {
  return property.rooms.find((room) => room.price_per_night === property.price_per_night);
}

export function getRoomError(room: ReturnType<typeof getCheckoutRoom>, guests: string) {
  if (!room) return "This room is unavailable.";
  return Number(guests) > room.max_guests ? `This room sleeps up to ${room.max_guests} adults.` : "";
}
