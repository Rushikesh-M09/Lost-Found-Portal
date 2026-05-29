export type ItemStatus = 'lost' | 'found';

export interface Item {
  id: string;
  title: string;
  description: string;
  category: string;
  status: ItemStatus;
  location: string;
  date: string;
  imageUrl: string;
  contactName: string;
  contactEmail: string;
  contactPhone?: string;
  createdAt: string;
}

export const categories = [
  'Electronics',
  'Jewelry',
  'Keys',
  'Bags & Wallets',
  'Clothing',
  'Documents',
  'Pets',
  'Sports Equipment',
  'Other'
];
