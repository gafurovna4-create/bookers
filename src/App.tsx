import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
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

  const handleAddBooking = async (input: CreateBookingInput) => {
    const createdBooking = await createBooking(input);
    setBookings((prev) => [createdBooking, ...prev]);
    setIsModalOpen(false);
  };

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-[#fbf7f8] text-[#30262a]">
      <div className="pointer-events-none absolute inset-0 opacity-50" aria-hidden="true">
        <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-[#9e2f4e]/10 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-[#d8a0af]/15 blur-3xl" />
      </div>

      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        totalBookings={bookings.length}
      />

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <Header onOpenSidebar={() => setIsSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Dashboard
            bookings={bookings}
            isLoading={isLoading}
            onOpenModal={() => setIsModalOpen(true)}
            onStatusChange={handleStatusChange}
          />
        </main>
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