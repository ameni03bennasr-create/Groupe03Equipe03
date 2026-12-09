export interface GroupedOffer {
  id: string;
  merchantId: string;
  merchantName: string;
  title: string;
  description: string;
  quantity: number;
  totalPrice: number;
  availableUntil: string; // Date/heure d'expiration
  createdAt: string;
}

export interface SurpriseBasket {
  id: string;
  merchantId: string;
  merchantName: string;
  title: string;
  description: string;
  price: number;
  initialPrice: number;
  quantity: number;
  availableUntil: string;
  imageUrl: string;
}