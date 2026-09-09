export type UserRole = "public" | "user" | "admin";

export type HotspotType = "coworking" | "school" | "koffieshop" | "bibliotheek" | "faciliteit";

export interface Hotspot {
  id: number;
  name: string;
  type: HotspotType;
  latitude: number;
  longitude: number;
  address: string | null;
  opening_hours: string | null;
  website: string | null;
  benefits: string | null;
}
