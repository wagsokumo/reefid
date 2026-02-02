
export interface SpeciesInfo {
  commonName: string;
  scientificName: string;
  family: string;
  habitat: string;
  diet: string;
  maxSize: string;
  funFact: string;
  careLevel: 'Easy' | 'Moderate' | 'Expert';
  reefSafe: boolean;
  groundingLinks?: Array<{ title: string; uri: string }>;
  wikiImageUrl?: string;
}

export interface IdentificationHistory {
  id: string;
  timestamp: number;
  imageUrl: string;
  species: SpeciesInfo;
}

export enum Tab {
  HOME = 'home',
  SCAN = 'scan',
  COLLECTION = 'collection',
  PRD = 'prd'
}
