export type UserRole = 'admin' | 'restaurant' | 'customer';

export interface UserProfile {
  uid: string;
  email: string;
  role: UserRole;
  displayName?: string;
  photoURL?: string;
  phoneNumber?: string;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  createdAt: number;
}

export interface Restaurant {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  logoUrl: string;
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  rating: number;
  deliveryRadius: number;
  minOrder: number;
  deliveryTime: string;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  categories: string[];
  commissionRate?: number;
  createdAt: number;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  available: boolean;
  sizes?: { name: string; price: number }[];
  createdAt: number;
}

export interface Order {
  id: string;
  customerId: string;
  restaurantId: string;
  riderId?: string;
  items: OrderItem[];
  total: number;
  deliveryFee: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'picked_up' | 'on_the_way' | 'delivered' | 'cancelled';
  paymentMethod: 'cash' | 'online';
  paymentStatus: 'pending' | 'paid' | 'failed';
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  createdAt: number;
  updatedAt: number;
}

export interface OrderItem {
  itemId: string;
  name: string;
  price: number;
  quantity: number;
  size?: string;
}
