import { User, AdminStats, Review, Notification, FAQ, TimeSlot } from '@/types';

export const mockUsers: User[] = [
  {
    id: 'user_1',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    phone: '+91 9876543210',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    role: 'customer',
    createdAt: '2024-01-15',
  },
  {
    id: 'user_2',
    name: 'Priya Patel',
    email: 'priya@example.com',
    phone: '+91 9876543211',
    role: 'customer',
    createdAt: '2024-02-20',
  },
  {
    id: 'admin_1',
    name: 'Admin User',
    email: 'admin@supertenthouse.com',
    phone: '+91 9876543200',
    role: 'admin',
    createdAt: '2023-01-01',
  },
];

export const adminStats: AdminStats = {
  totalCustomers: 1247,
  totalBookings: 856,
  totalRevenue: 45678000,
  pendingEvents: 23,
  completedEvents: 789,
  todayBookings: 8,
  monthlyRevenue: 5678000,
  activeCustomers: 456,
};

export const mockReviews: Review[] = [
  {
    id: 'rev_1',
    userId: 'user_1',
    userName: 'Rahul Sharma',
    userAvatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    packageId: 'pkg_1',
    rating: 5,
    comment: 'Absolutely stunning decoration! The team was professional and the setup exceeded all our expectations. Highly recommended for anyone looking for premium wedding decoration.',
    date: '2024-12-15',
  },
  {
    id: 'rev_2',
    userId: 'user_2',
    userName: 'Priya Patel',
    packageId: 'pkg_1',
    rating: 4,
    comment: 'Great service overall. The decoration was beautiful but could have been done a bit faster. Still worth the price.',
    date: '2024-12-10',
  },
  {
    id: 'rev_3',
    userId: 'user_1',
    userName: 'Rahul Sharma',
    packageId: 'pkg_5',
    rating: 5,
    comment: 'Perfect birthday decoration for my kid! The team setup everything on time and the kids loved it.',
    date: '2024-11-28',
  },
];

export const mockNotifications: Notification[] = [
  {
    id: 'notif_1',
    type: 'booking',
    title: 'Booking Confirmed',
    message: 'Your booking for Royal Wedding Bliss has been confirmed for 15th January 2025.',
    read: false,
    createdAt: '2024-12-20T10:30:00',
    data: { bookingId: 'book_1' },
  },
  {
    id: 'notif_2',
    type: 'offer',
    title: 'Seasonal Discount',
    message: 'Get 25% off on all wedding packages this month! Book now to avail the offer.',
    read: false,
    createdAt: '2024-12-19T08:00:00',
  },
  {
    id: 'notif_3',
    type: 'reminder',
    title: 'Event Reminder',
    message: 'Your event is scheduled for tomorrow. Our team will reach the venue by 8 AM.',
    read: true,
    createdAt: '2024-12-18T17:00:00',
    data: { bookingId: 'book_2' },
  },
];

export const faqs: FAQ[] = [
  {
    id: 'faq_1',
    question: 'What is included in the wedding decoration package?',
    answer: 'Our wedding decoration packages include stage decoration, flower arrangements, lighting, seating arrangement, entry gate decoration, and photo corner. Premium and Luxury packages include additional features like LED walls, specialized themes, and more.',
    category: 'Packages',
  },
  {
    id: 'faq_2',
    question: 'How far in advance should I book?',
    answer: 'We recommend booking at least 2-4 weeks in advance for smaller events and 1-2 months for larger weddings to ensure availability and proper planning.',
    category: 'Booking',
  },
  {
    id: 'faq_3',
    question: 'Can I customize the decoration theme?',
    answer: 'Yes! All our packages are fully customizable. You can choose specific colors, themes, and add additional services as per your requirements.',
    category: 'Customization',
  },
  {
    id: 'faq_4',
    question: 'What is the cancellation policy?',
    answer: 'Cancellations made 7 days before the event receive a full refund. Cancellations within 7 days receive 50% refund. No refund for cancellations within 48 hours.',
    category: 'Policy',
  },
  {
    id: 'faq_5',
    question: 'Do you provide services outside the city?',
    answer: 'We primarily serve within a 100km radius. For events outside this area, additional transportation charges apply. Please contact our support for more details.',
    category: 'Service Area',
  },
];

export const timeSlots: TimeSlot[] = [
  { id: 'slot_1', label: 'Morning (6 AM - 10 AM)', value: '06:00-10:00', available: true },
  { id: 'slot_2', label: 'Late Morning (10 AM - 2 PM)', value: '10:00-14:00', available: true },
  { id: 'slot_3', label: 'Afternoon (2 PM - 6 PM)', value: '14:00-18:00', available: false },
  { id: 'slot_4', label: 'Evening (6 PM - 10 PM)', value: '18:00-22:00', available: true },
  { id: 'slot_5', label: 'Night (10 PM - 2 AM)', value: '22:00-02:00', available: true },
];

export const heroBanners = [
  {
    id: 'banner_1',
    title: 'Wedding Season Special',
    subtitle: 'Up to 25% off on Premium Wedding Packages',
    image: 'https://images.pexels.com/photos/1114425/pexels-photo-1114425.jpeg?auto=compress&cs=tinysrgb&w=800',
    link: '/packages?category=wedding',
  },
  {
    id: 'banner_2',
    title: 'Birthday Celebrations',
    subtitle: 'Create magical moments for your loved ones',
    image: 'https://images.pexels.com/photos/169190/pexels-photo-169190.jpeg?auto=compress&cs=tinysrgb&w=800',
    link: '/packages?category=birthday',
  },
  {
    id: 'banner_3',
    title: 'Corporate Events',
    subtitle: 'Professional setups for your business events',
    image: 'https://images.pexels.com/photos/1114425/pexels-photo-1114425.jpeg?auto=compress&cs=tinysrgb&w=800',
    link: '/packages?category=corporate',
  },
];
