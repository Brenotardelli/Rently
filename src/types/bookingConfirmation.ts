export interface BookingConfirmationData {
  reference: string;
  email: string;
  roomName: string | null;
  breakfastIncluded: boolean;
  freeCancellation: boolean;
  propertyId: number;
  propertyName: string;
  imageUrl: string;
  address: string | null;
  destination: string | null;
  firstName: string;
  lastName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  total: number;
  currency: string;
}
