export interface Restaurant {
  id: string;
  name: string;
  address: string;
  city: string;
  department: string;
  category: string;
  type: string;
  description: string;
  rating: number;
  phone?: string;
  openingHours: string;
  priceRange: string;
  hasReservations: boolean;
  hasDelivery: boolean;
  hasWifi: boolean;
  hasParking: boolean;
  websiteUrl?: string;
  imageUrl?: string;
  imageUrls: string[];
  mapsQuery: string;
  ownerId?: string;
  createdAt: string;
  isActive: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'owner' | 'admin';
  createdAt: string;
}

export interface Owner {
  id: string;
  userId: string;
  restaurantId?: string;
  planType: 'basic' | 'premium' | 'enterprise';
  subscriptionStatus: 'active' | 'inactive' | 'pending';
  subscriptionEndDate?: string;
  createdAt: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  features: string[];
  popular?: boolean;
}

export interface Review {
  id: string;
  restaurantId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}
