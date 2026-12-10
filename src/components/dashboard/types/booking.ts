export type BookingStatus = 'pending' | 'confirmed' | 'cancelled'| 'completed';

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
  createdByRole?: 'admin' | 'master' | 'client';
  createdByName?: string;
}

export type CreateBookingInput = Omit<Booking, 'id'>;

// Komponent Props tiplari
export interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  isOpen: boolean;
  onClose: () => void;
  totalBookings?: number;
  userName?: string;
  userRole?: 'admin' | 'master' | 'client';
  isGuest?: boolean;
}

export interface HeaderProps {
  onOpenSidebar: () => void;
  bookings?: Booking[];
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  onSelectBookingSection?: () => void;
  userName?: string;
  onLogout?: () => void;
  isGuest?: boolean;
  onOpenAuth?: () => void;
  userRole?: 'admin' | 'master' | 'client';
  onStatusChange?: (id: string, status: BookingStatus) => void;
}

export interface StatusBadgeProps {
  status: BookingStatus;
}

export interface DashboardProps {
  bookings: Booking[];
  isLoading: boolean;
  onOpenModal: () => void;
  onStatusChange: (id: string, status: BookingStatus) => void;
  userRole?: 'admin' | 'master' | 'client';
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
  userRole?: 'admin' | 'master' | 'client';
  userName?: string;
}

export interface Master {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  phone: string;
  isAvailable: boolean;
}

export interface MastersPageProps {
  bookings: Booking[];
  onOpenModal: () => void;
}

export type ServiceCategory = 'all' | 'hair' | 'nails' | 'makeup' | 'brows';

export interface SalonService {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, 'all'>;
  price: string;
  duration: string;
  description: string;
}

export interface ServicesPageProps {
  bookings: Booking[];
  onOpenModal: (serviceName?: string) => void;
}