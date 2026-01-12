export interface UserPreferences {
  mood: string;
  budget: number;
  maxDistance: number;
  duration: number;
  location?: {
    latitude: number;
    longitude: number;
  };
}

export interface ActivitySuggestion {
  title: string;
  description: string;
  category: string;
  estimatedCost: number;
  estimatedDuration: number;
  distance?: number;
}
