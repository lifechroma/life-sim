export type SpotCategory =
  | 'cafe'
  | 'restaurant'
  | 'bookstore'
  | 'supermarket'
  | 'park'
  | 'station'
  | 'other'
  | 'home';

export type Spot = {
  id: string;
  areaId: string;
  name: string;
  mediaIds: string[];
  lat: number;
  lng: number;
  openingHours?: string;
  category: SpotCategory;
  hasWifi?: boolean;
  crowdLevel?: 'low' | 'medium' | 'high';
  hasPowerOutlet?: boolean;
  tags: string[];
  guideComment?: string;
};
