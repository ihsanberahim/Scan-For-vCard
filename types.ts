export interface ContactInfo {
  id?: string; // Unique identifier for saved cards
  firstName: string;
  lastName: string;
  title: string;
  company: string;
  mobilePhone: string;
  workPhone: string;
  email: string;
  website: string;
  address: string;
  notes?: string;
  cardImage?: string; // Base64 string of the card
}

export enum AppState {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  REVIEW = 'REVIEW',
  RESULT = 'RESULT',
  ERROR = 'ERROR',
  SAVED_CARDS = 'SAVED_CARDS'
}

export interface ExtractedDataResponse {
  contact: ContactInfo;
}

export interface AppSettings {
  autoCrop: boolean;
}

export type ProcessingStage = 'CROP' | 'EXTRACT';
