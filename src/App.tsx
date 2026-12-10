import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import BookingsPage from './components/BookingsPage';
import MastersPage from './components/MastersPage';
import ServicesPage from './components/ServicesPage';
import AddBookingModal from './components/AddBookingModal';
import AuthPage, { type AuthUser } from './components/AuthPage';
import type {
  Booking,
  BookingStatus,
  CreateBookingInput,
  NavSection,
} from './components/dashboard/types/booking';
import {
  createBooking,
  fetchBookings,
} from './components/dashboard/services/bookingServices';

export function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [pendingBooking, setPendingBooking] = useState(false);
  const [authUser, setAuthUser] = useState<AuthUser | null>(() => {
    try {
      const session = localStorage.getItem('bookers-session');
      return session ? JSON.parse(session) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    let isMounted = true;

    fetchBookings().then((data) => {
      if (isMounted) {
        setBookings(data);
        setIsLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [authUser]);

  const handleLogout = () => {
    localStorage.removeItem('bookers-session');
    setAuthUser(null);
  };

  const handleStatusChange = (id: string, newStatus: BookingStatus) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === id ? { ...booking, status: newStatus } : booking
      )
    );
  };

  const handleDeleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((booking) => booking.id !== id));
  };

  const handleAddBooking = async (input: CreateBookingInput) => {
    const createdBooking = await createBooking(input);
    setBookings((prev) => [createdBooking, ...prev]);
    setIsModalOpen(false);
  };

  const handleAuthenticate = (user: AuthUser) => {
    setAuthUser(user);
    setIsAuthOpen(false);
    if (pendingBooking) {
      setPendingBooking(false);
      setIsModalOpen(true);
    }
    if (user.role === 'master') setActiveSection('bookings');
    else if (user.role === 'client') setActiveSection('bookings');
    else setActiveSection('dashboard');
  };

  const handleRequestBooking = () => {
    if (!authUser) {
      setPendingBooking(true);
      setIsAuthOpen(true);
      return;
    }
    setIsModalOpen(true);
  };

  const visibleBookings =
    authUser?.role === 'master'
      ? bookings.filter((booking) =>
          booking.masterName.toLowerCase().includes(authUser.name.toLowerCase()) ||
          authUser.name.toLowerCase().includes(booking.masterName.toLowerCase())
        )
      : authUser?.role === 'client'
      ? bookings.filter((booking) =>
          booking.clientName.toLowerCase().includes(authUser.name.toLowerCase()) ||
          authUser.name.toLowerCase().includes(booking.clientName.toLowerCase())
        )
      : bookings;

  const renderContent = () => {
    switch (activeSection) {
      case 'bookings':
        return (
          <BookingsPage
            bookings={visibleBookings}
            isLoading={isLoading}
            onOpenModal={handleRequestBooking}
            userRole={authUser?.role}
            userName={authUser?.name}
            onStatusChange={handleStatusChange}
            onDeleteBooking={handleDeleteBooking}
          />
        );
      case 'masters':
        return (
          <MastersPage
            bookings={visibleBookings}
            onOpenModal={handleRequestBooking}
          />
        );
      case 'services':
        return (
          <ServicesPage
            bookings={visibleBookings}
            onOpenModal={handleRequestBooking}
          />
        );
      default:
        return (
          <Dashboard
            bookings={visibleBookings}
            isLoading={isLoading}
            onOpenModal={handleRequestBooking}
            onStatusChange={handleStatusChange}
          />
        );
    }
  };

  if (!authUser && isAuthOpen) {
    return (
      <AuthPage
        onAuthenticate={handleAuthenticate}
        onBack={() => {
          setIsAuthOpen(false);
          setPendingBooking(false);
        }}
      />
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        totalBookings={visibleBookings.length}
        userName={authUser?.name}
        userRole={authUser?.role}
        isGuest={!authUser}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onOpenSidebar={() => setIsSidebarOpen(true)}
          bookings={bookings}
          onSelectBookingSection={() => setActiveSection('bookings')}
          userName={authUser?.name}
          onLogout={handleLogout}
          isGuest={!authUser}
          onOpenAuth={() => setIsAuthOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6">{renderContent()}</main>
      </div>

      <AddBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddBooking={handleAddBooking}
      />
    </div>
  );
}

export default App;