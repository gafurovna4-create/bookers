import { useEffect, useMemo, useRef, useState } from 'react';
import { Bell, CheckCheck, LogOut, Menu, Search, X } from 'lucide-react';
import type { HeaderProps } from './dashboard/types/booking';

export default function Header({
  onOpenSidebar,
  bookings = [],
  searchQuery = '',
  onSearchChange,
  onSelectBookingSection,
  userName = 'Munira B.',
  onLogout,
  isGuest = false,
  onOpenAuth,
  userRole,
  onStatusChange,
}: HeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [readIds, setReadIds] = useState<string[]>([]);
  const notificationsRef = useRef<HTMLDivElement>(null);

  const pendingNotifications = useMemo(() => {
    if (userRole === 'client') {
      return bookings.filter((b) =>
        b.status === 'confirmed' || b.status === 'cancelled'
      );
    }
    if (userRole === 'admin') {
      return bookings;
    }
    return bookings.filter((b) => b.status === 'pending');
  }, [bookings, userRole]);

  const unreadCount = useMemo(() => {
    return pendingNotifications.filter((b) => !readIds.includes(b.id)).length;
  }, [pendingNotifications, readIds]);

  const handleMarkAllRead = () => {
    setReadIds(pendingNotifications.map((b) => b.id));
  };

  const handleToggleSearch = () => {
    if (isSearchOpen && onSearchChange) {
      onSearchChange('');
    }
    setIsSearchOpen((prev) => !prev);
    setIsNotificationsOpen(false);
  };

  const handleToggleNotifications = () => {
    setIsNotificationsOpen((prev) => !prev);
    setIsSearchOpen(false);
  };

  const handleClickOutside = (e: MouseEvent) => {
    if (notificationsRef.current && !notificationsRef.current.contains(e.target as Node)) {
      setIsNotificationsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!isNotificationsOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!notificationsRef.current?.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isNotificationsOpen]);

  const statusLabels = {
    pending: 'Kutilmoqda',
    confirmed: 'Tasdiqlangan',
    cancelled: 'Bekor qilingan',
    completed: 'Yakunlangan',
  };

  return (
    <header className="relative flex h-20 items-center justify-between border-b border-rose-100/80 bg-white px-4 sm:px-6">
      {/* Chap tomon: Mobil menyu + Sahifa nomi */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Menyuni ochish"
          className="rounded-full p-2 text-slate-600 transition hover:bg-rose-50 hover:text-rose-600 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h2 className="text-2xl font-semibold text-slate-800">
          Admin Panel
        </h2>
      </div>

      {/* O'ng tomon: Qidiruv, Bildirishnoma va Admin profili */}
      <div className="flex items-center gap-3">
        {/* Ochiladigan qidiruv inputi */}
        {isSearchOpen && (
          <div className="flex items-center rounded-full border border-rose-200 bg-rose-50/50 px-3 py-1.5 transition">
            <Search className="mr-2 h-6 w-6 text-rose-500" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Mijoz yoki xizmat..."
              className="w-32 bg-transparent text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none sm:w-48 sm:text-sm"
            />
            <button
              type="button"
              onClick={handleToggleSearch}
              aria-label="Qidiruvni yopish"
              className="ml-1 rounded-full p-0.5 text-slate-400 hover:bg-rose-100 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Qidiruv tugmasi */}
        {!isSearchOpen && (
          <button
            type="button"
            onClick={handleToggleSearch}
            aria-label="Qidiruv"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-rose-100 bg-rose-50/40 text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
          >
            <Search className="h-6 w-6" />
          </button>
        )}

        {/* Bildirishnoma tugmasi */}
        <div ref={notificationsRef} className="relative">
          <button
            type="button"
            onClick={handleToggleNotifications}
            aria-label="Bildirishnomalar"
            className={`relative flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 active:scale-95 ${
              isNotificationsOpen
                ? 'border-[#7f1734] bg-linear-to-br from-[#7f1734] to-[#b43e64] text-white shadow-[0_10px_24px_rgba(127,23,52,.24)]'
                : 'border-[#eadfe3] bg-white text-[#795f66] shadow-[0_6px_18px_rgba(93,48,61,.06)] hover:-translate-y-0.5 hover:border-[#dcb8c3] hover:bg-[#fdf7f8] hover:text-[#7f1734]'
            }`}
          >
            <Bell className={`h-4.5 w-4.5 ${isNotificationsOpen ? 'animate-bell-soft' : ''}`} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full border-2 border-white bg-[#b43e64] px-0.5 text-[8px] font-bold text-white shadow-sm">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Bildirishnomalar oynasi */}
          {isNotificationsOpen && (
            <div
              className="animate-scale-in fixed inset-x-3 top-18 z-50 overflow-hidden rounded-[22px] border border-[#eadfe3] bg-white shadow-[0_22px_70px_rgba(74,20,38,.22)] sm:absolute sm:inset-x-auto sm:top-14 sm:right-0 sm:w-90"
            >
              <div className="relative overflow-hidden border-b border-[#f1e7ea] px-5 py-4">
                <div className="absolute -top-12 right-0 h-24 w-24 rounded-full bg-[#f5dde5] blur-2xl" />
                <div className="relative flex items-center justify-between gap-3">
                  <div>
                    <p className="mb-1 text-[9px] font-bold tracking-[0.16em] text-[#b06d80] uppercase">Yangiliklar</p>
                    <h3 className="font-serif text-lg font-bold text-[#542531]">
                      {userRole === 'admin'
                        ? 'Bronlar faoliyati'
                        : userRole === 'master'
                          ? 'Bron so‘rovlari'
                          : 'Broningiz holati'}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#9b8189]">
                      {unreadCount > 0
                        ? userRole === 'client'
                          ? `${unreadCount} ta bron holati yangilandi`
                          : userRole === 'admin'
                            ? `${unreadCount} ta bron faoliyati`
                            : `${unreadCount} ta yangi kutilayotgan bron`
                        : 'Yangi bildirishnoma yo‘q'}
                    </p>
                  </div>

                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={handleMarkAllRead}
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#eadfe3] bg-white px-3 py-2 text-xs font-bold text-[#963650] transition-all hover:-translate-y-0.5 hover:border-[#dcb8c3] hover:bg-[#fdf7f8]"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      O‘qildi
                    </button>
                  )}
                </div>
              </div>

              <div className="max-h-82.5 space-y-2.5 overflow-y-auto p-3">
                {pendingNotifications.length === 0 ? (
                  <div className="py-8 text-center">
                    <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-[#f8edf1] text-[#9e3153]">
                      <CheckCheck className="h-5 w-5" />
                    </span>
                    <p className="mt-3 text-xs font-medium text-[#9b8189]">
                      {userRole === 'admin'
                        ? 'Bronlar faoliyati hali mavjud emas.'
                        : 'Hozircha kutilayotgan bronlar mavjud emas.'}
                    </p>
                  </div>
                ) : (
                  pendingNotifications.map((item, index) => {
                    const isUnread = !readIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        style={{ animationDelay: `${index * 45}ms` }}
                        className={`animate-fade-up rounded-2xl border p-3.5 transition-all duration-300 ${
                          isUnread
                            ? 'border-[#edcfd8] bg-linear-to-r from-[#fdf6f8] to-white shadow-[0_8px_20px_rgba(127,23,52,.05)] hover:-translate-y-0.5 hover:border-[#dab2bf]'
                            : 'border-[#f0e8ea] bg-[#fcfafb] opacity-75'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#542531]">
                              {item.clientName}
                            </p>
                            <p className="mt-1 text-xs font-medium text-[#963650]">{item.service}</p>
                          </div>
                          {isUnread && (
                            <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#b43e64] ring-4 ring-[#f7eaf0]" />
                          )}
                        </div>
                        <p className="mt-2 text-[11px] text-[#9b8189]">
                          {item.dateTime} <span className="mx-1 text-[#d2bdc3]">•</span> {item.masterName}
                        </p>
                        {userRole === 'admin' && (
                          <span className="mt-3 inline-flex rounded-full bg-[#f4edf6] px-2.5 py-1 text-[10px] font-bold text-[#67439a]">
                            {statusLabels[item.status]}
                          </span>
                        )}
                        {userRole === 'master' && item.status === 'pending' && onStatusChange && (
                          <div className="mt-3 flex gap-2">
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation();
                                onStatusChange(item.id, 'confirmed');
                              }}
                              className="flex-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
                            >
                              Tasdiqlash
                            </button>
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation();
                                onStatusChange(item.id, 'cancelled');
                              }}
                              className="flex-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
                            >
                              Bekor qilish
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              {onSelectBookingSection && (
                <div className="border-t border-[#f1e7ea] p-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNotificationsOpen(false);
                      onSelectBookingSection();
                    }}
                    className="group w-full rounded-[14px] bg-linear-to-r from-[#78182f] to-[#b43e64] py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(127,23,52,.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(127,23,52,.24)] active:translate-y-0"
                  >
                    Barcha bronlarni ko‘rish
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Ajratuvchi chiziq + Admin profili */}
        <div className="hidden h-8 w-px bg-linear-to-b from-transparent via-[#eadfe3] to-transparent sm:block" />

        <button
          type="button"
          onClick={isGuest ? onOpenAuth : onLogout}
          aria-label={isGuest ? 'Kirish yoki ro‘yxatdan o‘tish' : 'Hisobdan chiqish'}
          className="group flex items-center gap-2.5 rounded-2xl border border-transparent px-1.5 py-1 transition-all duration-300 hover:border-[#eadfe3] hover:bg-[#fdf7f8] active:scale-[0.98] sm:pr-2"
        >
          {isGuest ? (
            <>
              <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#78182f] via-[#9e3153] to-[#bd6d85] text-sm font-bold text-white shadow-[0_8px_18px_rgba(127,23,52,.18)] ring-2 ring-white">
                AD
              </span>
              <span className="hidden min-w-22 text-left sm:block">
                <span className="block text-base font-bold text-[#542531]">Administrator</span>
                <span className="mt-0.5 block text-sm font-medium text-[#9b8189]">Kirish / Ro‘yxatdan o‘tish</span>
              </span>
            </>
          ) : (
            <>
              <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#78182f] via-[#9e3153] to-[#bd6d85] text-sm font-bold text-white shadow-[0_8px_18px_rgba(127,23,52,.18)] ring-2 ring-white">
                {userName.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}
              </span>
              <span className="hidden min-w-22 text-left sm:block">
                <span className="block text-base font-bold text-[#542531]">{userName}</span>
                <span className="mt-0.5 block text-sm font-medium text-[#9b8189]">Hisobdan chiqish</span>
              </span>
              <LogOut className="hidden h-4 w-4 text-[#b59aa2] sm:block" />
            </>
          )}
        </button>
      </div>
    </header>
  );
}