import type { Booking, BookingStatus, CreateBookingInput } from "../types/booking";

const initialBookings: Booking[] = [
  {
    id: '1',
    clientName: 'Malika Karimova',
    phone: '+998 90 123 45 67',
    masterName: 'Nilufar Azimova',
    service: 'Soch kesish va ukladka',
    dateTime: '2026-12-10 10:00',
    status: 'confirmed',
  },
  {
    id: '2',
    clientName: 'Zarina Toshmatova',
    phone: '+998 93 456 78 90',
    masterName: 'Madina Sobirova',
    service: 'Manikyur (Gel-lak)',
    dateTime: '2026-12-10 11:30',
    status: 'pending',
  },
  {
    id: '3',
    clientName: 'Dilnoza Rahimova',
    phone: '+998 97 777 11 22',
    masterName: 'Sevara Yusupova',
    service: 'Kechki makiyaj',
    dateTime: '2026-12-10 14:00',
    status: 'confirmed',
  },
  {
    id: '4',
    clientName: 'Shahnoza Alieva',
    phone: '+998 91 333 44 55',
    masterName: 'Nilufar Azimova',
    service: 'Soch bo‘yash (Airtouch)',
    dateTime: '2026-12-11 12:00',
    status: 'cancelled',
  },
  {
    id: '5',
    clientName: 'Gulsanam Qodirova',
    phone: '+998 94 888 99 00',
    masterName: 'Madina Sobirova',
    service: 'Pedikyur SPA',
    dateTime: '2026-12-11 15:30',
    status: 'pending',
  },
];

const BOOKINGS_STORAGE_KEY = 'bookers-bookings';

// Bronlarni saqlangan holatda yoki boshlang‘ich ma’lumotlardan yuklash
export async function fetchBookings(): Promise<Booking[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      try {
        const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY);
        resolve(saved ? JSON.parse(saved) : [...initialBookings]);
      } catch {
        resolve([...initialBookings]);
      }
    }, 400);
  });
}

// Yangi bron yaratish (mock)
export async function createBooking(data: CreateBookingInput): Promise<Booking> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newBooking: Booking = {
        ...data,
        id: globalThis.crypto?.randomUUID?.() ?? `booking-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      };

      try {
        const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY);
        const existing: Booking[] = saved ? JSON.parse(saved) : [];
        localStorage.setItem(
          BOOKINGS_STORAGE_KEY,
          JSON.stringify([newBooking, ...existing])
        );
      } catch {
        // Brauzer xotirasi ishlamasa, App ichidagi holat baribir yangilanadi.
      }

      resolve(newBooking);
    }, 250);
  });
}

export const STATUS_LABELS: Record<BookingStatus, string> = {
  pending: 'Kutilmoqda',
  confirmed: 'Tasdiqlangan',
  cancelled: 'Bekor qilingan',
  completed: 'Yakunlangan',
};