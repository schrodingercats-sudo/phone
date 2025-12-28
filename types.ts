
export interface Contact {
  id: string;
  name: string;
  number: string;
  type: 'mobile' | 'home' | 'work';
  avatarColor: string;
  isFavorite?: boolean;
  email?: string;
}

export interface CallLog {
  id: string;
  contactId: string;
  name: string;
  number: string;
  time: string; // e.g., "32 min ago", "5:06 pm"
  status: 'incoming' | 'outgoing' | 'missed';
  callCount?: number; // e.g., (3)
  sim?: 'HD' | 'Jio' | string; // Icon indicator
}

export type ViewState = 'home' | 'keypad';
