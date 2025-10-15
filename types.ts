
export enum UrgencyLevel {
  None = "None",
  UrgentInjury = "Urgent Injury",
  SickDistressed = "Sick / Distressed",
  Abandoned = "Abandoned",
}

export interface DogPost {
  id: string;
  reporterName: string;
  photos: string[]; // base64 strings
  description: string;
  age: number; // in months
  size: 'small' | 'medium' | 'large';
  behavior: string;
  medicalInfo: string;
  urgency: UrgencyLevel;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  timestamp: number;
}

export interface Pupdate {
  id: string;
  dogName: string;
  beforePhoto: string;
  afterPhoto: string;
  story: string;
}
