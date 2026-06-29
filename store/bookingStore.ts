import { create } from 'zustand';
import { Package, AddOnService, Booking, TimeSlot, Address } from '@/types';
import { packages, addOnServices, timeSlots, mockBookings } from '@/mock';

interface BookingState {
  selectedPackage: Package | null;
  eventDate: string;
  eventTime: TimeSlot | null;
  venue: string;
  guestCount: number;
  selectedAddOns: { service: AddOnService; quantity: number }[];
  selectedAddress: Address | null;
  paymentMethod: string;

  currentBookings: Booking[];
  pastBookings: Booking[];

  setPackage: (pkg: Package) => void;
  setEventDate: (date: string) => void;
  setEventTime: (slot: TimeSlot) => void;
  setVenue: (venue: string) => void;
  setGuestCount: (count: number) => void;
  addAddOn: (service: AddOnService, quantity: number) => void;
  removeAddOn: (serviceId: string) => void;
  setPaymentMethod: (method: string) => void;
  setSelectedAddress: (address: Address) => void;

  calculateSubtotal: () => number;
  calculateDiscount: () => number;
  calculateTaxes: () => number;
  calculateTotal: () => number;

  createBooking: () => Booking;
  resetBooking: () => void;

  getPackagesByIds: (ids: string[]) => Package[];
  fetchBookings: () => void;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  selectedPackage: null,
  eventDate: '',
  eventTime: null,
  venue: '',
  guestCount: 50,
  selectedAddOns: [],
  selectedAddress: null,
  paymentMethod: 'UPI',
  currentBookings: [],
  pastBookings: [],

  setPackage: (pkg) => set({ selectedPackage: pkg }),
  setEventDate: (date) => set({ eventDate: date }),
  setEventTime: (slot) => set({ eventTime: slot }),
  setVenue: (venue) => set({ venue }),
  setGuestCount: (count) => set({ guestCount: count }),

  addAddOn: (service, quantity) => {
    set((state) => {
      const existing = state.selectedAddOns.find(
        (a) => a.service.id === service.id
      );
      if (existing) {
        return {
          selectedAddOns: state.selectedAddOns.map((a) =>
            a.service.id === service.id ? { ...a, quantity } : a
          ),
        };
      }
      return {
        selectedAddOns: [...state.selectedAddOns, { service, quantity }],
      };
    });
  },

  removeAddOn: (serviceId) => {
    set((state) => ({
      selectedAddOns: state.selectedAddOns.filter(
        (a) => a.service.id !== serviceId
      ),
    }));
  },

  setPaymentMethod: (method) => set({ paymentMethod: method }),
  setSelectedAddress: (address) => set({ selectedAddress: address }),

  calculateSubtotal: () => {
    const state = get();
    let total = state.selectedPackage?.price || 0;
    state.selectedAddOns.forEach((addon) => {
      total += addon.service.price * addon.quantity;
    });
    return total;
  },

  calculateDiscount: () => {
    const state = get();
    return state.selectedPackage?.discount
      ? (state.selectedPackage.price * state.selectedPackage.discount) / 100
      : 0;
  },

  calculateTaxes: () => {
    const subtotal = get().calculateSubtotal();
    const discount = get().calculateDiscount();
    return (subtotal - discount) * 0.18;
  },

  calculateTotal: () => {
    const subtotal = get().calculateSubtotal();
    const discount = get().calculateDiscount();
    const taxes = get().calculateTaxes();
    return subtotal - discount + taxes;
  },

  createBooking: () => {
    const state = get();
    const booking: Booking = {
      id: `book_${Date.now()}`,
      packageId: state.selectedPackage!.id,
      package: state.selectedPackage!,
      userId: 'user_1',
      eventName: state.selectedPackage!.title,
      eventDate: state.eventDate,
      eventTime: state.eventTime?.value || '',
      venue: state.venue,
      address: state.selectedAddress!,
      guestCount: state.guestCount,
      addOns: state.selectedAddOns,
      subtotal: state.calculateSubtotal(),
      discount: state.calculateDiscount(),
      taxes: state.calculateTaxes(),
      total: state.calculateTotal(),
      status: 'pending',
      paymentMethod: state.paymentMethod,
      paymentStatus: 'paid',
      createdAt: new Date().toISOString(),
      timeline: [
        {
          status: 'pending',
          timestamp: new Date().toISOString(),
          description: 'Booking submitted successfully',
          completed: true,
        },
      ],
    };

    set((state) => ({
      currentBookings: [booking, ...state.currentBookings],
    }));

    return booking;
  },

  resetBooking: () =>
    set({
      selectedPackage: null,
      eventDate: '',
      eventTime: null,
      venue: '',
      guestCount: 50,
      selectedAddOns: [],
      selectedAddress: null,
      paymentMethod: 'UPI',
    }),

  getPackagesByIds: (ids) => {
    return packages.filter((p) => ids.includes(p.id));
  },

  fetchBookings: () => {
    set({
      currentBookings: mockBookings.filter(
        (b) => !['completed', 'cancelled'].includes(b.status)
      ),
      pastBookings: mockBookings.filter((b) =>
        ['completed', 'cancelled'].includes(b.status)
      ),
    });
  },

  updateBookingStatus: (id, status) => {
    set((state) => ({
      currentBookings: state.currentBookings.map((b) =>
        b.id === id
          ? {
              ...b,
              status,
              timeline: [
                ...b.timeline,
                {
                  status,
                  timestamp: new Date().toISOString(),
                  description: `Booking ${status.replace('_', ' ')}`,
                  completed: true,
                },
              ],
            }
          : b
      ),
      pastBookings: state.pastBookings.map((b) =>
        b.id === id
          ? {
              ...b,
              status,
              timeline: [
                ...b.timeline,
                {
                  status,
                  timestamp: new Date().toISOString(),
                  description: `Booking ${status.replace('_', ' ')}`,
                  completed: true,
                },
              ],
            }
          : b
      ),
    }));
  },
}));
