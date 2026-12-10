import { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Phone,
  Plus,
  Scissors,
  Search,
  User,
  XCircle,
} from 'lucide-react';
import type {
  BookingStatus,
  DashboardProps,
  FilterStatus,
} from './dashboard/types/booking';
import StatusBadge from './StatusBadge';

const filterTabs: { id: FilterStatus; label: string }[] = [
  { id: 'all', label: 'Barchasi' },
  { id: 'pending', label: 'Kutilmoqda' },
  { id: 'confirmed', label: 'Tasdiqlangan' },
  { id: 'cancelled', label: 'Bekor qilingan' },
  { id: 'completed', label: 'Yakunlangan' }
];

export default function Dashboard({
  bookings,
  isLoading,
  onOpenModal,
  onStatusChange,
  userRole,
}: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');

  const stats = useMemo(() => {
    return {
      total: bookings.length,
      pending: bookings.filter((b) => b.status === 'pending').length,
      confirmed: bookings.filter((b) => b.status === 'confirmed').length,
      cancelled: bookings.filter((b) => b.status === 'cancelled').length,
      
    };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesStatus =
        statusFilter === 'all' || booking.status === statusFilter;
      const matchesSearch = booking.clientName
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [bookings, statusFilter, searchQuery]);

  return (
    <div className="animate-fade-up space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[11px] font-bold tracking-[.18em] text-[#b06d80] uppercase">
            <span className="h-px w-8 bg-[#c99aaa]" />
            Bugungi faoliyat
          </div>
          <h1 className="font-serif text-5xl font-bold tracking-tight text-[#542531] sm:text-5xl">
            Broningizni nazorat qiling
          </h1>
          <p className="mt-2 text-sm text-[#9b8189]">
            Mijozlar yozuvlarini kuzating, filtrlang va yangi bron qo‘shing
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenModal}
          className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-linear-to-r from-[#7f1734] to-[#ad3559] px-5 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_rgba(127,23,52,.22)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(127,23,52,.28)] active:translate-y-0"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/15 transition group-hover:rotate-90">
            <Plus className="h-4 w-4" />
          </span>
          Yangi bron qo‘shish
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="group relative overflow-hidden rounded-[22px] border border-[#eadde1] bg-white p-5 shadow-[0_10px_35px_rgba(92,43,57,.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(92,43,57,.12)]">
          <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#7f1734]/5 transition-transform duration-300 group-hover:scale-150" />
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#9b8189]">Jami bronlar</span>
            <span className="rounded-2xl bg-linear-to-br from-[#7f1734] to-[#b84b6d] p-3 text-white shadow-[0_8px_18px_rgba(127,23,52,.18)] transition group-hover:rotate-6 group-hover:scale-110">
              <Calendar className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-4 text-4xl font-bold tracking-tight text-[#542531]">{stats.total}</p>
        </div>

        <div className="group rounded-[22px] border border-[#f1dfc7] bg-linear-to-br from-white to-[#fffaf2] p-5 shadow-[0_10px_35px_rgba(154,106,42,.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(154,106,42,.12)]">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#9b8189]">Kutilmoqda</span>
            <span className="rounded-2xl bg-amber-100 p-3 text-amber-600 transition group-hover:rotate-6 group-hover:scale-110"><Clock className="h-5 w-5" /></span>
          </div>
          <p className="mt-4 text-4xl font-bold tracking-tight text-amber-600">{stats.pending}</p>
        </div>

        <div className="group rounded-[22px] border border-[#d5eadf] bg-linear-to-br from-white to-[#f7fff9] p-5 shadow-[0_10px_35px_rgba(55,125,83,.05)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(55,125,83,.11)]">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#9b8189]">Tasdiqlangan</span>
            <span className="rounded-2xl bg-emerald-100 p-3 text-emerald-600 transition group-hover:rotate-6 group-hover:scale-110"><CheckCircle2 className="h-5 w-5" /></span>
          </div>
          <p className="mt-4 text-4xl font-bold tracking-tight text-emerald-600">{stats.confirmed}</p>
        </div>

        <div className="group rounded-[22px] border border-[#ead5dc] bg-linear-to-br from-white to-[#fff7f9] p-5 shadow-[0_10px_35px_rgba(127,23,52,.05)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(127,23,52,.11)]">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#9b8189]">Bekor qilingan</span>
            <span className="rounded-2xl bg-[#f5e4ea] p-3 text-[#a62e50] transition group-hover:rotate-6 group-hover:scale-110"><XCircle className="h-5 w-5" /></span>
          </div>
          <p className="mt-4 text-4xl font-bold tracking-tight text-[#a62e50]">{stats.cancelled}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-[22px] border border-[#eadde1] bg-white/80 p-3.5 shadow-[0_10px_35px_rgba(92,43,57,.05)] backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {filterTabs.map((tab) => {
            const isActive = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`rounded-xl px-4 py-2.5 text-sm font-bold transition-all duration-200 ${isActive ? 'scale-[1.02] bg-linear-to-r from-[#7f1734] to-[#a82d51] text-white shadow-[0_8px_18px_rgba(127,23,52,.16)]' : 'text-[#967982] hover:-translate-y-0.5 hover:bg-[#f7eef1] hover:text-[#7f1734]'}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#b08b96]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Mijoz ismi bo‘yicha qidirish..."
            className="w-full rounded-2xl border border-[#eadde1] bg-[#fffafb] py-3 pr-4 pl-11 text-sm text-[#542531] placeholder:text-[#c2adb4] transition focus:-translate-y-0.5 focus:border-[#b75a74] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#7f1734]/5"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="animate-fade-up rounded-[22px] border border-[#eadde1] bg-white p-12 text-center">
          <div className="mx-auto h-1.5 w-32 overflow-hidden rounded-full bg-[#f0e4e8]">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-linear-to-r from-[#7f1734] to-[#d58aa0]" />
          </div>
          <p className="mt-4 text-sm font-medium text-[#9b8189]">Bronlar yuklanmoqda...</p>
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="animate-scale-in rounded-[22px] border border-[#eadde1] bg-white p-12 text-center shadow-[0_10px_35px_rgba(92,43,57,.05)]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f6edf0] text-[#9e2f4e]">
            <Calendar className="h-6 w-6" />
          </div>
          <p className="mt-4 text-base font-bold text-[#542531]">Bronlar topilmadi</p>
          <p className="mt-1 text-sm text-[#9b8189]">Qidiruv so‘zini o‘zgartiring yoki yangi bron qo‘shing.</p>
        </div>
      ) : (
        <>
          <div className="hidden overflow-hidden rounded-[26px] border border-[#eadde1] bg-white shadow-[0_14px_42px_rgba(92,43,57,.08)] md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-240 border-collapse text-left">
                <thead className="bg-[#fbf7f8] text-[10px] font-bold tracking-[0.14em] text-[#a17d89] uppercase">
                  <tr>
                    <th className="px-5 py-4">Mijoz</th>
                    <th className="px-5 py-4">Telefon</th>
                    <th className="px-5 py-4">Master</th>
                    <th className="px-5 py-4">Xizmat turi</th>
                    <th className="px-5 py-4">Sana va vaqt</th>
                    <th className="px-5 py-4 text-right">Holat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1e9ec]">
                  {filteredBookings.map((booking) => {
                    const [date, time] = booking.dateTime.split(' ');
                    return (
                      <tr key={booking.id} className="group bg-white text-sm transition-all duration-200 hover:bg-[#fff8fa]">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#f2dfe5] to-[#ddb1bf] text-sm font-bold text-[#7f1734] ring-4 ring-[#fbf5f7]">
                              {booking.clientName.charAt(0).toUpperCase()}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-bold text-[#542531]">{booking.clientName}</p>
                              <p className="mt-0.5 text-xs text-[#ad969d]">Mijoz</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <span className="inline-flex items-center gap-2 font-medium text-[#816973]"><Phone className="h-3.5 w-3.5 text-[#bd8a9a]" />{booking.phone}</span>
                        </td>
                        <td className="px-5 py-4"><span className="font-semibold text-[#70565e]">{booking.masterName}</span></td>
                        <td className="px-5 py-4"><span className="rounded-xl bg-[#f8f1f3] px-3 py-2 font-medium text-[#70565e]">{booking.service}</span></td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#f8edf1] text-[#9e3153]"><Calendar className="h-4 w-4" /></span>
                            <div>
                              <p className="font-bold text-[#70565e]">{date}</p>
                              {time && <p className="mt-0.5 text-xs font-semibold text-[#b08b96]">{time}</p>}
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          {userRole === 'master' ? (
                            <select aria-label="Bron holatini o'zgartirish" value={booking.status} onChange={(e) => onStatusChange(booking.id, e.target.value as BookingStatus)} className="ml-auto block rounded-xl border border-[#eadde1] bg-white px-3 py-2.5 text-xs font-bold text-[#7f1734] shadow-sm outline-none transition focus:border-[#b75a74] focus:ring-4 focus:ring-[#7f1734]/5">
                              <option value="pending">Kutilmoqda</option>
                              <option value="confirmed">Tasdiqlangan</option>
                              <option value="cancelled">Bekor qilingan</option>
                            </select>
                          ) : (
                            <StatusBadge status={booking.status} />
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:hidden">
            {filteredBookings.map((booking, index) => (
              <div
                key={booking.id}
                style={{ animationDelay: `${index * 70}ms` }}
                className="animate-fade-up space-y-3 rounded-[22px] border border-[#eadde1] bg-white p-4 shadow-[0_10px_30px_rgba(92,43,57,.08)] transition duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-[#542531]">{booking.clientName}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#9b8189]">
                      <Phone className="h-3.5 w-3.5 text-[#b06d80]" />{booking.phone}
                    </p>
                  </div>
                  <StatusBadge status={booking.status} />
                </div>

                <div className="space-y-2 border-t border-[#f3edf0] pt-3 text-sm text-[#816973]">
                  <p className="flex items-center gap-2"><User className="h-4 w-4 text-[#b06d80]" /><span>Master: {booking.masterName}</span></p>
                  <p className="flex items-center gap-2"><Scissors className="h-4 w-4 text-[#b06d80]" /><span>{booking.service}</span></p>
                  <p className="flex items-center gap-2"><Calendar className="h-4 w-4 text-[#b06d80]" /><span>{booking.dateTime}</span></p>
                </div>

                {userRole === 'master' && (
                  <div className="border-t border-[#f3edf0] pt-3">
                    <select
                      aria-label="Bron holatini o'zgartirish"
                      value={booking.status}
                      onChange={(e) => onStatusChange(booking.id, e.target.value as BookingStatus)}
                      className="w-full rounded-xl border border-[#eadde1] bg-[#fffafb] px-3 py-2.5 text-xs font-bold text-[#7f1734] focus:border-[#b75a74] focus:outline-none"
                    >
                      <option value="pending">Holat: Kutilmoqda</option>
                      <option value="confirmed">Holat: Tasdiqlangan</option>
                      <option value="cancelled">Holat: Bekor qilingan</option>
                    </select>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}