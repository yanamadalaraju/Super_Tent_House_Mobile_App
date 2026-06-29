export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  role: 'customer' | 'admin';
  createdAt: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  address: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  description: string;
  packageCount: number;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  unit: 'per_event' | 'per_day' | 'per_hour' | 'per_piece';
}

export interface AddOnService {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  unit: string;
}

export interface Package {
  id: string;
  title: string;
  category: string;
  type: 'basic' | 'premium' | 'luxury';
  images: string[];
  gallery: string[];
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  includedServices: string[];
  guestLimit: number;
  duration: string;
  availability: boolean;
  rating: number;
  reviewCount: number;
  featured: boolean;
  trending: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  packageId: string;
  rating: number;
  comment: string;
  date: string;
  images?: string[];
}

export interface Booking {
  id: string;
  packageId: string;
  package: Package;
  userId: string;
  eventName: string;
  eventDate: string;
  eventTime: string;
  venue: string;
  address: Address;
  guestCount: number;
  addOns: { service: AddOnService; quantity: number }[];
  subtotal: number;
  discount: number;
  taxes: number;
  total: number;
  status: BookingStatus;
  paymentMethod: string;
  paymentStatus: 'pending' | 'paid' | 'failed';
  createdAt: string;
  timeline: BookingTimelineItem[];
}

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'team_assigned'
  | 'on_the_way'
  | 'setup_started'
  | 'completed'
  | 'cancelled';

export interface BookingTimelineItem {
  status: BookingStatus;
  timestamp: string;
  description: string;
  completed: boolean;
}

export interface Notification {
  id: string;
  type: 'booking' | 'payment' | 'reminder' | 'offer' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  data?: Record<string, any>;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  subject: string;
  message: string;
  status: 'open' | 'in_progress' | 'resolved';
  createdAt: string;
}

export interface AdminStats {
  totalCustomers: number;
  totalBookings: number;
  totalRevenue: number;
  pendingEvents: number;
  completedEvents: number;
  todayBookings: number;
  monthlyRevenue: number;
  activeCustomers: number;
}

export interface TimeSlot {
  id: string;
  label: string;
  value: string;
  available: boolean;
}
