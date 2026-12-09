import { useMemo, useState } from 'react';
import {
  Calendar,
  Phone,
  Plus,
  Scissors,
  Search,
  Trash2,
  User,
} from 'lucide-react';

import StatusBadge from './StatusBadge';
import type { 
    BookingsPageProps, 
    BookingStatus, 
    FilterStatus} 
    from './dashboard/types/booking';

const filterTabs: { id: FilterStatus; label: string }[] = [
  { id: 'all', label: 'Barchasi' },
  { id: 'pending', label: 'Kutilmoqda' },
  { id: 'confirmed', label: 'Tasdiqlangan' },
  { id: 'cancelled', label: 'Bekor qilingan' },
];

export default function BookingsPage({
  bookings,
  isLoading,
  onOpenModal,
  onStatusChange,
  onDeleteBooking,
}: BookingsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [masterFilter, setMasterFilter] = useState<string>('all');

  // Mavjud masterlar ro'yxatini dinamik yig'ish
  const masters = useMemo(() => {
    const uniqueMasters = Array.from(
      new Set(bookings.map((b) => b.masterName))
    );
    return uniqueMasters;
  }, [bookings]);

  // Holat, Master va Qidiruv bo'yicha filtrlash
  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesStatus =
        statusFilter === 'all' || booking.status === statusFilter;
      const matchesMaster =
        masterFilter === 'all' || booking.masterName === masterFilter;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        booking.clientName.toLowerCase().includes(query) ||
        booking.phone.toLowerCase().includes(query);

      return matchesStatus && matchesMaster && matchesSearch;
    });
  }, [bookings, statusFilter, masterFilter, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Yuqori sarlavha */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Barcha bronlar ({filteredBookings.length})
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Bronlarni holat va master bo‘yicha saralang, tahrirlang yoki o‘chiring
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-rose-700 active:scale-[0.99]"
        >
          <Plus className="h-4 w-4" />
          Yangi bron
        </button>
      </div>

      {/* Filterlar paneli */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Holat tablari */}
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => {
              const isActive = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-rose-600 text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Master filtri va Qidiruv */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              aria-label="Master bo'yicha filter"
              value={masterFilter}
              onChange={(e) => setMasterFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-700 focus:border-rose-500 focus:bg-white focus:outline-none"
            >
              <option value="all">Barcha masterlar</option>
              {masters.map((master) => (
                <option key={master} value={master}>
                  {master}
                </option>
              ))}
            </select>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ism yoki telefon..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Ro'yxat */}
      {isLoading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
          Ma’lumotlar yuklanmoqda...
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-base font-semibold text-slate-800">
            Mos bronlar topilmadi
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Filtrlarni tozalab ko‘ring yoki yangi bron yarating.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop jadval */}
          <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs md:block">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  <tr>
                    <th className="px-5 py-3.5">Mijoz</th>
                    <th className="px-5 py-3.5">Telefon</th>
                    <th className="px-5 py-3.5">Master</th>
                    <th className="px-5 py-3.5">Xizmat</th>
                    <th className="px-5 py-3.5">Sana va vaqt</th>
                    <th className="px-5 py-3.5">Holat</th>
                    <th className="px-5 py-3.5 text-right">Boshqarish</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredBookings.map((booking) => (
                    <tr
                      key={booking.id}
                      className="transition hover:bg-slate-50/80"
                    >
                      <td className="px-5 py-4 font-semibold text-slate-900">
                        {booking.clientName}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {booking.phone}
                      </td>
                      <td className="px-5 py-4 text-slate-700">
                        {booking.masterName}
                      </td>
                      <td className="px-5 py-4 text-slate-700">
                        {booking.service}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {booking.dateTime}
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={booking.status} />
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <select
                            aria-label="Holatni o'zgartirish"
                            value={booking.status}
                            onChange={(e) =>
                              onStatusChange(
                                booking.id,
                                e.target.value as BookingStatus
                              )
                            }
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-rose-500 focus:outline-none"
                          >
                            <option value="pending">Kutilmoqda</option>
                            <option value="confirmed">Tasdiqlangan</option>
                            <option value="cancelled">Bekor qilingan</option>
                          </select>

                          <button
                            type="button"
                            onClick={() => onDeleteBooking(booking.id)}
                            title="Bronni o'chirish"
                            aria-label="Bronni o'chirish"
                            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobil kartalar */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {filteredBookings.map((booking) => (
              <div
                key={booking.id}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {booking.clientName}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                      <Phone className="h-3.5 w-3.5" />
                      {booking.phone}
                    </p>
                  </div>
                  <StatusBadge status={booking.status} />
                </div>

                <div className="space-y-1.5 border-t border-slate-100 pt-3 text-sm text-slate-600">
                  <p className="flex items-center gap-2">
                    <User className="h-4 w-4 text-slate-400" />
                    <span>{booking.masterName}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Scissors className="h-4 w-4 text-slate-400" />
                    <span>{booking.service}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-slate-400" />
                    <span>{booking.dateTime}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2 border-t border-slate-100 pt-3">
                  <select
                    aria-label="Holatni o'zgartirish"
                    value={booking.status}
                    onChange={(e) =>
                      onStatusChange(
                        booking.id,
                        e.target.value as BookingStatus
                      )
                    }
                    className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-rose-500 focus:bg-white focus:outline-none"
                  >
                    <option value="pending">Holat: Kutilmoqda</option>
                    <option value="confirmed">Holat: Tasdiqlangan</option>
                    <option value="cancelled">Holat: Bekor qilingan</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => onDeleteBooking(booking.id)}
                    aria-label="Bronni o'chirish"
                    className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
