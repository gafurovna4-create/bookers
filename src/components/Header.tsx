import { Bell, Menu, Search } from 'lucide-react';
import type { HeaderProps } from './dashboard/types/booking';

export default function Header({ onOpenSidebar }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-[#eadde1]/80 bg-white/75 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSidebar}
          aria-label="Menyuni ochish"
          className="rounded-xl border border-[#eadde1] bg-white p-2.5 text-[#7f1734] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#f8eff2] lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <p className="text-[10px] font-bold tracking-[.22em] text-[#b08b96] uppercase">Bookers Studio</p>
          <h2 className="mt-0.5 text-lg font-bold text-[#542531]">Bronlarni boshqarish</h2>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button aria-label="Qidirish" className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#eadde1] bg-white text-[#9b7d86] shadow-sm transition hover:scale-105 hover:border-[#d9b5c0] hover:text-[#7f1734] sm:flex">
          <Search className="h-4 w-4" />
        </button>
        <button aria-label="Bildirishnomalar" className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#eadde1] bg-white text-[#9b7d86] shadow-sm transition hover:scale-105 hover:border-[#d9b5c0] hover:text-[#7f1734]">
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#bd3f65] ring-2 ring-white" />
        </button>
        <div className="ml-1 hidden items-center gap-2 border-l border-[#eadde1] pl-3 sm:flex">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#67162f] to-[#b44a69] text-xs font-bold text-white shadow-md">MB</div>
          <div className="hidden md:block">
            <p className="text-sm font-bold text-[#542531]">Munira B.</p>
            <p className="text-[11px] text-[#ad929b]">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}