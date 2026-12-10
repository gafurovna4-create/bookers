import { useMemo, useState } from 'react';
import {
  Calendar,
  Phone,
  Plus,
  Scissors,
  Search,
  User,
} from 'lucide-react';

import StatusBadge from './StatusBadge';
import type { BookingsPageProps, FilterStatus } from './dashboard/types/booking';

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
  userRole,
}: BookingsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [masterFilter, setMasterFilter] = useState<string>('all');
  const isAdmin = userRole === 'admin';
  const isMaster = userRole === 'master';
  const isClient = userRole === 'client';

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

  const masterBookings = useMemo(
    () => filteredBookings.filter((booking) => booking.createdByRole === 'master'),
    [filteredBookings]
  );

  const clientBookings = useMemo(
    () => filteredBookings.filter((booking) => booking.createdByRole !== 'master'),
    [filteredBookings]
  );

  return (
    <div className="animate-fade-up space-y-5 sm:space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1 text-[11px] font-bold tracking-[0.16em] text-[#9d5267] uppercase">
            Bron boshqaruvi
          </p>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-[#542531] sm:text-5xl">
            {isMaster || isClient ? 'Mening bronlarim' : 'Barcha bronlar'}{' '}
            <span className="text-[#b43e64]">({filteredBookings.length})</span>
          </h1>
          <p className="mt-1.5 text-xl text-[#9b8189]">
            Bronlarni holat va master bo‘yicha saralang
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenModal}
          className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#78182f] to-[#b83d65] px-5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(127,23,52,.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(127,23,52,.28)] active:translate-y-0"
        >
          <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
          {isClient ? 'Bron qilish' : 'Yangi bron'}
        </button>
      </div>

      <div className="rounded-[22px] border border-[#eadfe3] bg-white/90 p-3 shadow-[0_10px_35px_rgba(93,48,61,.06)] backdrop-blur sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="scrollbar-none flex gap-2 overflow-x-auto pb-1 lg:pb-0">
            {filterTabs.map((tab) => {
              const isActive = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`relative shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold transition-all duration-300 ${
                    isActive
                      ? 'bg-[#821936] text-white shadow-[0_8px_18px_rgba(130,25,54,.18)]'
                      : 'bg-[#f8f3f4] text-[#876b73] hover:-translate-y-0.5 hover:bg-[#f1e6e9] hover:text-[#7f1734]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            {!isMaster && !isClient && (
              <select
                aria-label="Master bo'yicha filter"
                value={masterFilter}
                onChange={(e) => setMasterFilter(e.target.value)}
                className="h-11 rounded-xl border border-[#eadfe3] bg-[#fcf9fa] px-3.5 text-sm font-medium text-[#71575e] outline-none transition focus:border-[#b85c78] focus:bg-white focus:ring-4 focus:ring-[#a93d60]/10"
              >
                <option value="all">Barcha masterlar</option>
                {masters.map((master) => (
                  <option key={master} value={master}>
                    {master}
                  </option>
                ))}
              </select>
            )}

            <div className="relative w-full sm:w-60">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#b59aa2]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ism yoki telefon..."
                className="h-11 w-full rounded-xl border border-[#eadfe3] bg-[#fcf9fa] pr-4 pl-10 text-sm text-[#542531] outline-none transition placeholder:text-[#baa7ac] focus:border-[#b85c78] focus:bg-white focus:ring-4 focus:ring-[#a93d60]/10"
              />
            </div>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex min-h-64 items-center justify-center rounded-[22px] border border-[#eadfe3] bg-white">
          <div className="flex items-center gap-3 text-sm font-medium text-[#9b8189]">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#eadfe3] border-t-[#9e3153]" />
            Ma’lumotlar yuklanmoqda...
          </div>
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="rounded-[22px] border border-dashed border-[#decbd1] bg-white p-12 text-center">
          <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#f8edf1] text-[#9e3153]">
            <Calendar className="h-5 w-5" />
          </div>
          <p className="font-serif text-lg font-bold text-[#542531]">
            Mos bronlar topilmadi
          </p>
          <p className="mt-1 text-sm text-[#9b8189]">
            Filtrlarni o‘zgartiring yoki yangi bron yarating.
          </p>
        </div>
      ) : (
        <>
          <div className="hidden overflow-hidden rounded-[26px] border border-[#eadfe3] bg-white shadow-[0_14px_42px_rgba(93,48,61,.08)] md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-220 border-collapse text-left text-sm">
                <thead className="bg-linear-to-r from-[#faf6f7] to-[#fffafa] text-[10px] font-bold tracking-[0.14em] text-[#a48d93] uppercase">
                  <tr>
                    <th className="px-5 py-4">Mijoz</th>
                    <th className="px-5 py-4">Telefon</th>
                    <th className="px-5 py-4">Master</th>
                    <th className="px-5 py-4">Xizmat</th>
                    <th className="px-5 py-4">Sana va vaqt</th>
                    <th className="px-5 py-4 text-right">Holat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f3edef]">
                  {isAdmin ? (
                    <>
                      <tr>
                        <td colSpan={6} className="bg-[#fdf5f7] px-5 py-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-[#7f1734]">
                              Master bronlari
                            </span>
                            <span className="rounded-full bg-[#eedfe3] px-2.5 py-1 text-xs font-bold text-[#963650]">
                              {masterBookings.length}
                            </span>
                          </div>
                        </td>
                      </tr>
                      {masterBookings.map((booking, index) => (
                        <tr
                          key={booking.id}
                          style={{ animationDelay: `${index * 55}ms` }}
                          className="animate-fade-up transition-all duration-300 hover:bg-[#fdf7f8]"
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#f1dce3] to-[#dcaabc] text-xs font-bold text-[#7f1734]">
                                {booking.clientName.charAt(0).toUpperCase()}
                              </span>
                              <span className="font-bold text-[#542531]">
                                {booking.clientName}
                              </span>
                            </div>
                          </td>
                          <td className="px-5 py-4 font-medium text-[#7d6970]">
                            {booking.phone}
                          </td>
                          <td className="px-5 py-4 text-[#70565e]">
                            {booking.masterName}
                          </td>
                          <td className="px-5 py-4 text-[#70565e]">
                            {booking.service}
                          </td>
                          <td className="px-5 py-4 whitespace-nowrap text-[#70565e]">
                            {booking.dateTime}
                          </td>
                          <td className="px-5 py-4">
                            <StatusBadge status={booking.status} />
                          </td>
                        </tr>
                      ))}
                      <tr>
                        <td colSpan={6} className="bg-[#f7f4ff] px-5 py-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-[#67439a]">
                              Mijozlar bronlari
                            </span>
                            <span className="rounded-full bg-[#ebe5f7] px-2.5 py-1 text-xs font-bold text-[#67439a]">
                              {clientBookings.length}
                            </span>
                          </div>
                        </td>
                      </tr>
                      {clientBookings.map((booking, index) => (
                        <tr
                          key={booking.id}
                          style={{ animationDelay: `${index * 55}ms` }}
                          className="animate-fade-up transition-all duration-300 hover:bg-[#fdf7f8]"
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#eee8fa] to-[#cbbade] text-xs font-bold text-[#67439a]">
                                {booking.clientName.charAt(0).toUpperCase()}
                              </span>
                              <span className="font-bold text-[#542531]">
                                {booking.clientName}
                              </span>
                            </div>
                          </td>
                          <td className="px-5 py-4 font-medium text-[#7d6970]">
                            {booking.phone}
                          </td>
                          <td className="px-5 py-4 text-[#70565e]">
                            {booking.masterName}
                          </td>
                          <td className="px-5 py-4 text-[#70565e]">
                            {booking.service}
                          </td>
                          <td className="px-5 py-4 whitespace-nowrap text-[#70565e]">
                            {booking.dateTime}
                          </td>
                          <td className="px-5 py-4">
                            <StatusBadge status={booking.status} />
                          </td>
                        </tr>
                      ))}
                    </>
                  ) : (
                    filteredBookings.map((booking, index) => (
                      <tr
                        key={booking.id}
                        style={{ animationDelay: `${index * 55}ms` }}
                        className="animate-fade-up transition-all duration-300 hover:bg-[#fdf7f8]"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#f1dce3] to-[#dcaabc] text-xs font-bold text-[#7f1734]">
                              {booking.clientName.charAt(0).toUpperCase()}
                            </span>
                            <span className="font-bold text-[#542531]">
                              {booking.clientName}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-4 font-medium text-[#7d6970]">
                          {booking.phone}
                        </td>
                        <td className="px-5 py-4 text-[#70565e]">
                          {booking.masterName}
                        </td>
                        <td className="px-5 py-4 text-[#70565e]">
                          {booking.service}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-[#70565e]">
                          {booking.dateTime}
                        </td>
                        <td className="px-5 py-4">
                          <StatusBadge status={booking.status} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:hidden">
            {filteredBookings.map((booking, index) => (
              <div
                key={booking.id}
                style={{ animationDelay: `${index * 55}ms` }}
                className="animate-fade-up rounded-[20px] border border-[#eadfe3] bg-white p-4 shadow-[0_10px_30px_rgba(93,48,61,.07)] transition-all duration-300 active:scale-[0.99]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#f1dce3] to-[#dcaabc] text-sm font-bold text-[#7f1734]">
                      {booking.clientName.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-bold text-[#542531]">
                        {booking.clientName}
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#9b8189]">
                        <Phone className="h-3.5 w-3.5" />
                        {booking.phone}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={booking.status} />
                </div>

                <div className="mt-4 space-y-2 rounded-xl bg-[#fcf9fa] p-3 text-sm text-[#70565e]">
                  <p className="flex items-center gap-2">
                    <User className="h-4 w-4 text-[#b7778b]" />
                    <span>{booking.masterName}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Scissors className="h-4 w-4 text-[#b7778b]" />
                    <span>{booking.service}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#b7778b]" />
                    <span>{booking.dateTime}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}