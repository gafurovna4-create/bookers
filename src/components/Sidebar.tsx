import { CalendarCheck, LayoutDashboard, Scissors, Users, X } from 'lucide-react';
import type { NavSection, SidebarProps } from './dashboard/types/booking';

const navItems: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }>; badge?: boolean }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'bookings', label: 'Bronlar', icon: CalendarCheck, badge: true },
  { id: 'masters', label: 'Masterlar', icon: Users },
  { id: 'services', label: 'Xizmatlar', icon: Scissors },
];

export default function Sidebar({
  activeSection,
  onSelectSection,
  isOpen,
  onClose,
  totalBookings = 0,
  userName = 'Mehmon',
  userRole,
  isGuest = false,
}: SidebarProps) {
  const roleLabels = {
    admin: 'Administrator',
    master: 'Master',
    client: 'Mijoz',
  };
  const profileLabel = isGuest ? 'Mehmon foydalanuvchi' : roleLabels[userRole ?? 'client'];
  const initials = userName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleSelect = (id: NavSection) => {
    onSelectSection(id);
    onClose();
  };

  const visibleNavItems = isGuest
    ? navItems
    : userRole === 'admin'
      ? navItems
      : userRole === 'master'
        ? navItems.filter((item) => item.id === 'bookings')
        : navItems.filter((item) => item.id === 'dashboard' || item.id === 'bookings' || item.id === 'services');

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Menyuni yopish"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-[#32121d]/45 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-40 flex w-67 flex-col border-r border-[#eadde1] bg-white/95 shadow-[12px_0_40px_rgba(81,32,48,0.06)] backdrop-blur-xl transition-transform duration-300 ease-out lg:static lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-20 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="animate-float-soft flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-[#821a3c] to-[#bd4d70] text-white shadow-[0_10px_24px_rgba(130,26,60,.25)]">
              <Scissors className="h-5 w-5" />
            </div>
            <div>
              <span className="font-serif text-[22px] font-bold tracking-tight text-[#64132f]">BOOKERS</span>
              <p className="mt-0.5 text-xs font-bold tracking-[.18em] text-[#b08b96] uppercase">Salon Admin</p>
            </div>
          </div>

          <button onClick={onClose} aria-label="Menyuni yopish" className="rounded-xl p-2 text-[#9b7d86] transition hover:bg-[#f6edf0] hover:text-[#7f1734] lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-5">
          {visibleNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`group flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-semibold transition-all duration-200 ${isActive ? 'bg-linear-to-r from-[#7f1734] to-[#a82d51] text-white shadow-[0_10px_24px_rgba(127,23,52,.18)] -translate-y-px' : 'text-[#806770] hover:translate-x-1 hover:bg-[#f8eff2] hover:text-[#7f1734]'}`}
              >
                <span className="flex items-center gap-3">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-xl transition ${isActive ? 'bg-white/15' : 'bg-[#f5eff1] group-hover:bg-white'}`}>
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  {item.label}
                </span>

                {item.badge && (
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${isActive ? 'bg-white/20 text-white' : 'bg-[#eedfe3] text-[#9a3150]'}`}>
                    {totalBookings}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4">
          <div className="flex items-center gap-3 rounded-2xl border border-[#eadde1] bg-linear-to-br from-[#fffafa] to-[#f8eff2] p-3.5 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-linear-to-br from-[#67162f] to-[#b44a69] text-sm font-bold text-white shadow-md">{initials}</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-[#5b303d]">{userName}</p>
              <p className="truncate text-xs text-[#ad929b]">{profileLabel}</p>
            </div>
            {!isGuest && <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 ring-4 ring-emerald-50" />}
          </div>
        </div>
      </aside>
    </>
  );
}