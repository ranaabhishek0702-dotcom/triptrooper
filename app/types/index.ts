export interface UserProfile {
  name: string;
  email: string;
  createdAt: number;
}

export interface Trip {
  id?: string;
  destination: string;
  budget: number;
  days: number;
  createdAt: number;
  itinerary?: object;
  status: "draft" | "generated";
}

export interface SearchHistoryEntry {
  id?: string;
  destination: string;
  budget: number;
  days: number;
  searchedAt: number;
}

export interface FavoriteEntry {
  id?: string;
  tripId: string;
  destination: string;
  savedAt: number;
}