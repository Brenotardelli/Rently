import type { PropertyDetailsApi } from "../../types/propertyApi";

export function getCheckoutRoom(property: PropertyDetailsApi) {
  return property.rooms.find((room) => room.price_per_night === property.price_per_night);
}
