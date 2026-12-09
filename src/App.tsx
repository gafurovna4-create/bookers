import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import BookingsPage from './components/BookingsPage';
import MastersPage from './components/MastersPage';
import ServicesPage from './components/ServicesPage';
import AddBookingModal from './components/AddBookingModal';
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
  }, []);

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

  const renderContent = () => {
    switch (activeSection) {
      case 'bookings':
        return (
          <BookingsPage
            bookings={bookings}
            isLoading={isLoading}
            onOpenModal={() => setIsModalOpen(true)}
            onStatusChange={handleStatusChange}
            onDeleteBooking={handleDeleteBooking}
          />
        );
      case 'masters':
        return (
          <MastersPage
            bookings={bookings}
            onOpenModal={() => setIsModalOpen(true)}
          />
        );
      case 'services':
        return (
          <ServicesPage
            bookings={bookings}
            onOpenModal={() => setIsModalOpen(true)}
          />
        );
      default:
        return (
          <Dashboard
            bookings={bookings}
            isLoading={isLoading}
            onOpenModal={() => setIsModalOpen(true)}
            onStatusChange={handleStatusChange}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        totalBookings={bookings.length}
      />

      <div className="flex min-w-0 flex-1 flex-col">
       
      <Header
         onOpenSidebar={() => setIsSidebarOpen(true)}
         bookings={bookings}
         onSelectBookingSection={() => setActiveSection('bookings')}
/     >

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