export interface Room {
  id: string;
  name: string;
  description: string;
  images: string[];
  price: {
    hourly: number;
    daily: number;
  };
  size: number; // em m²
  location: {
    city: string;
    neighborhood: string;
    address: string;
  };
  amenities: string[];
  rating: number;
  reviewsCount: number;
  ownerId: string;
  ownerName: string;
  ownerAvatar?: string;
  isFurnished: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  type: 'owner' | 'client';
  createdAt: Date;
}

export interface Owner extends User {
  type: 'owner';
  businessName: string;
  verified: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  roomId?: string;
  content: string;
  timestamp: Date;
  read: boolean;
}

export interface Conversation {
  id: string;
  participants: string[];
  lastMessage: Message;
  room?: Room;
}

export interface Booking {
  id: string;
  roomId: string;
  clientId: string;
  ownerId: string;
  date: Date;
  startTime: string;
  endTime: string;
  type: 'hourly' | 'daily';
  status: 'pending' | 'confirmed' | 'cancelled';
  totalPrice: number;
}

export interface SearchFilters {
  city?: string;
  neighborhood?: string;
  minPrice?: number;
  maxPrice?: number;
  minSize?: number;
  maxSize?: number;
  isFurnished?: boolean;
  amenities?: string[];
}

export interface OwnerStats {
  totalRooms: number;
  totalViews: number;
  totalBookings: number;
  monthlyRevenue: number;
}
