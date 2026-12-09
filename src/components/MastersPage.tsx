import { useMemo, useState } from 'react';
import {
  Award,
  CalendarPlus,
  Phone,
  Search,
  Star,
} from 'lucide-react';
import type { Master, MastersPageProps } from './dashboard/types/booking';


const MASTERS_DATA: Master[] = [
  {
    id: 'm1',
    name: 'Nilufar Azimova',
    specialty: 'Stilist-kolorist (Soch kesish va bo‘yash)',
    experience: '6 yil tajriba',
    rating: 4.9,
    phone: '+998 90 211 34 56',
    isAvailable: true,
  },
  {
    id: 'm2',
    name: 'Madina Sobirova',
    specialty: 'Manikyur va Pedikyur ustasi',
    experience: '4 yil tajriba',
    rating: 4.8,
    phone: '+998 93 512 78 90',
    isAvailable: true,
  },
  {
    id: 'm3',
    name: 'Sevara Yusupova',
    specialty: 'Vizajist (Kechki va to‘y makiyaji)',
    experience: '5 yil tajriba',
    rating: 5.0,
    phone: '+998 97 645 12 34',
    isAvailable: true,
  },
  {
    id: 'm4',
    name: 'Kamola Rustamova',
    specialty: 'Qosh va kiprik laminatsiyasi ustasi',
    experience: '3 yil tajriba',
    rating: 4.7,
    phone: '+998 91 890 45 21',
    isAvailable: false,
  },
];

export default function MastersPage({
  bookings,
  onOpenModal,
}: MastersPageProps
) {
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const filteredMasters = useMemo(() => {
    return MASTERS_DATA.filter((master) => {
      const matchesStatus = !onlyAvailable || master.isAvailable;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        master.name.toLowerCase().includes(query) ||
        master.specialty.toLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [searchQuery, onlyAvailable]);

  // Har bir masterga tegishli bronlar sonini hisoblash
  const getMasterBookingCount = (masterName: string) => {
    return bookings.filter(
      (b) => b.masterName === masterName && b.status !== 'cancelled'
    ).length;
  };

  return (
    <div className="animate-fade-up space-y-5 sm:space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1 text-[11px] font-bold tracking-[0.16em] text-[#9d5267] uppercase">
            Jamoamiz
          </p>
          <h1 className="font-serif text-2xl font-bold tracking-tight text-[#542531] sm:text-3xl">
            Salon masterlari{' '} 
            <span className="text-[#b43e64]">({filteredMasters.length})</span>
          </h1>
          <p className="mt-1.5 text-sm text-[#9b8189]">
            Mutaxassislar jamoasi va bandlik holati
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenModal}
          className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#78182f] to-[#b83d65] px-5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(127,23,52,.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(127,23,52,.28)] active:translate-y-0"
        >
          <CalendarPlus className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
          Masterga bron yozish
        </button>
      </div>

      <div className="flex flex-col gap-3 rounded-[22px] border border-[#eadfe3] bg-white/90 p-3 shadow-[0_10px_35px_rgba(93,48,61,.06)] backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:p-4">
        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#b59aa2]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Master ismi yoki yo‘nalishi..."
            className="h-11 w-full rounded-xl border border-[#eadfe3] bg-[#fcf9fa] pr-4 pl-10 text-sm text-[#542531] outline-none transition placeholder:text-[#baa7ac] focus:border-[#b85c78] focus:bg-white focus:ring-4 focus:ring-[#a93d60]/10"
          />
        </div>

        <label className="inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-xl px-3 text-sm font-bold text-[#71575e] transition hover:bg-[#f8f3f4] select-none">
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => setOnlyAvailable(e.target.checked)}
            className="h-4 w-4 rounded border-[#d7c3c9] accent-[#8e2445]"
          />
          Faqat ish joyidagilar
        </label>
      </div>

      {filteredMasters.length === 0 ? (
        <div className="rounded-[22px] border border-dashed border-[#decbd1] bg-white p-12 text-center">
          <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#f8edf1] text-[#9e3153]">
            <Search className="h-5 w-5" />
          </div>
          <p className="font-serif text-lg font-bold text-[#542531]">Master topilmadi</p>
          <p className="mt-1 text-sm text-[#9b8189]">
            Qidiruv so‘zini yoki filtrni o‘zgartiring.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredMasters.map((master, index) => {
            const activeBookingsCount = getMasterBookingCount(master.name);
            const initials = master.name
              .split(' ')
              .map((n) => n[0])
              .join('');

            return (
              <article
                key={master.id}
                style={{ animationDelay: `${index * 70}ms` }}
                className="animate-fade-up group relative overflow-hidden rounded-3xl border border-[#eadfe3] bg-white p-5 shadow-[0_12px_36px_rgba(93,48,61,.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#dcb8c3] hover:shadow-[0_18px_44px_rgba(93,48,61,.12)]"
              >
                <div className="absolute top-0 right-0 h-24 w-24 -translate-y-10 translate-x-10 rounded-full bg-[#f7edf1] opacity-70 blur-2xl transition-transform duration-500 group-hover:scale-125" />

                <div className="relative flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="relative grid h-14 w-14 shrink-0 place-items-center rounded-[18px] bg-linear-to-br from-[#f1dce3] via-[#dfb9c5] to-[#bd6d85] text-base font-bold text-[#71162f] shadow-[0_10px_20px_rgba(127,23,52,.12)] transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
                      {initials}
                      <span
                        className={`absolute right-0 bottom-0 h-3.5 w-3.5 rounded-full border-[3px] border-white ${
                          master.isAvailable ? 'bg-emerald-400' : 'bg-slate-300'
                        }`}
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate font-serif text-lg font-bold text-[#542531]">
                        {master.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium leading-relaxed text-[#9b8189]">
                        {master.specialty}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${
                      master.isAvailable
                        ? 'bg-[#edf8f2] text-[#25845a] ring-[#62b38b]/25'
                        : 'bg-[#f5f3f3] text-[#84777a] ring-[#b9aaae]/20'
                    }`}
                  >
                    {master.isAvailable ? 'Ish joyida' : 'Dam olishda'}
                  </span>
                </div>

                <div className="relative mt-5 grid grid-cols-2 gap-2 rounded-2xl border border-[#f1e7ea] bg-[#fcf9fa] p-3 sm:grid-cols-3">
                  <div className="flex items-center gap-2 text-xs text-[#70565e]">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#f5eaf0] text-[#a33a58]">
                      <Award className="h-4 w-4" />
                    </span>
                    <span className="font-bold leading-tight">{master.experience}</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#70565e]">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#fff7e8] text-[#ca861d]">
                      <Star className="h-4 w-4 fill-current" />
                    </span>
                    <span className="font-bold">{master.rating.toFixed(1)}</span>
                  </div>

                  <div className="col-span-2 flex items-center justify-between border-t border-[#eee3e6] pt-2 text-xs text-[#70565e] sm:col-span-1 sm:justify-end sm:border-t-0 sm:pt-0">
                    <span>Bronlar</span>
                    <span className="ml-2 grid h-8 min-w-8 place-items-center rounded-lg bg-[#8e2445] px-2 text-sm font-bold text-white shadow-[0_6px_14px_rgba(142,36,69,.16)]">
                      {activeBookingsCount}
                    </span>
                  </div>
                </div>

                <div className="relative mt-4 flex items-center justify-between border-t border-[#f1e7ea] pt-4">
                  <span className="flex items-center gap-2 text-xs font-medium text-[#9b8189]">
                    <Phone className="h-3.5 w-3.5 text-[#b7778b]" />
                    {master.phone}
                  </span>

                  <button
                    type="button"
                    onClick={onOpenModal}
                    className="rounded-xl border border-[#ead4da] bg-[#fbf4f6] px-3.5 py-2 text-xs font-bold text-[#963650] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8e2445] hover:bg-[#8e2445] hover:text-white hover:shadow-[0_8px_18px_rgba(142,36,69,.18)]"
                  >
                    Yozilish
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}