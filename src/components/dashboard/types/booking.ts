export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';

export type FilterStatus = 'all' | BookingStatus;

export type NavSection = 'dashboard' | 'bookings' | 'masters' | 'services';

export interface Booking {
  id: string;
  clientName: string;
  phone: string;
  masterName: string;
  service: string;
  dateTime: string;
  status: BookingStatus;
}

export type CreateBookingInput = Omit<Booking, 'id'>;

// Komponent Props tiplari
export interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  isOpen: boolean;
  onClose: () => void;
  totalBookings?: number;
}

export interface HeaderProps {
  onOpenSidebar: () => void;
}

export interface StatusBadgeProps {
  status: BookingStatus;
}

export interface DashboardProps {
  bookings: Booking[];
  isLoading: boolean;
  onOpenModal: () => void;
  onStatusChange: (id: string, status: BookingStatus) => void;
}

export interface AddBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddBooking: (data: CreateBookingInput) => Promise<void> | void;
}

export interface BookingsPageProps {
  bookings: Booking[];
  isLoading: boolean;
  onOpenModal: () => void;
  onStatusChange: (id: string, status: BookingStatus) => void;
  onDeleteBooking: (id: string) => void;
}