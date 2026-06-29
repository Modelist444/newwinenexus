export interface ChurchEvent {
  id: string;
  title: string;
  frequency: string;
  timing: string;
  venue: string;
  type: 'weekly' | 'monthly' | 'annual' | 'bi-annual';
  icon: string;
  description: string;
  link?: string;
  passcode?: string;
}

export interface Sermon {
  id: string;
  title: string;
  date: string;
  preacher: string;
  youtubeUrl: string;
  thumbnailUrl: string;
  description: string;
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  currency: string;
  note?: string;
  reference?: string;
}

export interface PropheticDeclaration {
  id: string;
  title: string;
  content: string;
  year: string;
}
