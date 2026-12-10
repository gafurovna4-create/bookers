import { useMemo, useState } from 'react';
import {
  CalendarPlus,
  Clock,
  Search,
  Sparkles,
  Tag,
} from 'lucide-react';
import type { SalonService, ServiceCategory, ServicesPageProps } from './dashboard/types/booking';


const SERVICES_DATA: SalonService[] = [
  {
    id: 's1',
    name: 'Soch kesish va ukladka',
    category: 'hair',
    price: '180 000 so‘m',
    duration: '60 daq',
    description: 'Individual shakl berish, yuvish va professional ukladka',
  },
  {
    id: 's2',
    name: 'Soch bo‘yash (Airtouch)',
    category: 'hair',
    price: '650 000 so‘m',
    duration: '180 daq',
    description: 'Zamonaviy texnikada mayin rang o‘tishi va himoya parvarishi',
  },
  {
    id: 's3',
    name: 'Manikyur (Gel-lak)',
    category: 'nails',
    price: '150 000 so‘m',
    duration: '75 daq',
    description: 'Apparatli tozalash, mustahkamlash va chidamli gel-lak qoplama',
  },
  {
    id: 's4',
    name: 'Pedikyur SPA',
    category: 'nails',
    price: '200 000 so‘m',
    duration: '90 daq',
    description: 'To‘liq oyoq parvarishi, piling, namlantiruvchi maska va qoplama',
  },
  {
    id: 's5',
    name: 'Kechki makiyaj',
    category: 'makeup',
    price: '300 000 so‘m',
    duration: '70 daq',
    description: 'Tadbir va kechalar uchun barqaror va nafis obraz yaratish',
  },
  {
    id: 's6',
    name: 'Qosh va kiprik laminatsiyasi',
    category: 'brows',
    price: '220 000 so‘m',
    duration: '60 daq',
    description: 'Tabiiy shakl berish, oziqlantirish va bo‘yash muolajasi',
  },
];

const categoryTabs: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Barchasi' },
  { id: 'hair', label: 'Soch xizmatlari' },
  { id: 'nails', label: 'Tirnoq servisi' },
  { id: 'makeup', label: 'Makiyaj' },
  { id: 'brows', label: 'Qosh va kiprik' },
];

const categoryLabels: Record<Exclude<ServiceCategory, 'all'>, string> = {
  hair: 'Soch xizmatlari',
  nails: 'Tirnoq servisi',
  makeup: 'Makiyaj',
  brows: 'Qosh va kiprik',
};

export default function ServicesPage({
  bookings,
  onOpenModal,
}: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    return SERVICES_DATA.filter((service) => {
      const matchesCategory =
        selectedCategory === 'all' || service.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        service.name.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const getServiceBookings = (serviceName: string) => {
    return bookings
      .filter((booking) => booking.service === serviceName)
      .sort((a, b) => a.dateTime.localeCompare(b.dateTime));
  };

  // Ushbu xizmatga necha marta bron qilinganini hisoblash
  const getServiceUsageCount = (serviceName: string) => {
    return bookings.filter((b) => b.service === serviceName).length;
  };

  return (
    <div className="animate-fade-up space-y-5 sm:space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1 text-[20px] font-bold tracking-[0.16em] text-[#9d5267] uppercase">
            Xizmatlar menyusi
          </p>
          <h1 className="font-serif text-5xl font-bold tracking-tight text-[#542531] sm:text-5xl">
            Salon xizmatlari{' '}
            <span className="text-[#b43e64]">({filteredServices.length})</span>
          </h1>
          <p className="mt-1.5 text-xl text-[#9b8189]">
            Narxlar, davomiylik va xizmatlar haqida ma’lumot
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenModal()}
          className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#78182f] to-[#b83d65] px-5 text-base font-bold text-white shadow-[0_12px_28px_rgba(127,23,52,.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(127,23,52,.28)] active:translate-y-0"
        >
          <CalendarPlus className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
          Xizmatga bron qilish
        </button>
      </div>

      <div className="rounded-[22px] border border-[#eadfe3] bg-white/90 p-3 shadow-[0_10px_35px_rgba(93,48,61,.06)] backdrop-blur sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="scrollbar-none flex gap-2 overflow-x-auto pb-1 lg:pb-0">
            {categoryTabs.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`shrink-0 rounded-xl px-4 py-2.5 text-base font-bold transition-all duration-300 ${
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

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#b59aa2]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Xizmat nomini qidirish..."
              className="h-11 w-full rounded-xl border border-[#eadfe3] bg-[#fcf9fa] pr-4 pl-10 text-base text-[#542531] outline-none transition placeholder:text-[#baa7ac] focus:border-[#b85c78] focus:bg-white focus:ring-4 focus:ring-[#a93d60]/10"
            />
          </div>
        </div>
      </div>

      {filteredServices.length === 0 ? (
        <div className="rounded-[22px] border border-dashed border-[#decbd1] bg-white p-12 text-center">
          <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#f8edf1] text-[#9e3153]">
            <Search className="h-5 w-5" />
          </div>
          <p className="font-serif text-lg font-bold text-[#542531]">Xizmat topilmadi</p>
          <p className="mt-1 text-sm text-[#9b8189]">
            Qidiruv so‘zini yoki toifani o‘zgartiring.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredServices.map((service, index) => {
            const bookingsCount = getServiceUsageCount(service.name);
            const serviceBookings = getServiceBookings(service.name);

            return (
              <article
                key={service.id}
                style={{ animationDelay: `${index * 70}ms` }}
                className="animate-fade-up group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-3xl border border-[#eadfe3] bg-white p-5 shadow-[0_12px_36px_rgba(93,48,61,.07)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#dcb8c3] hover:shadow-[0_20px_48px_rgba(93,48,61,.13)]"
              >
                <div className="absolute -top-14 -right-14 h-32 w-32 rounded-full bg-[#f7edf1] opacity-80 blur-2xl transition-transform duration-500 group-hover:scale-125 group-hover:bg-[#efdbe2]" />

                <div className="relative">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#eedfe3] bg-[#fbf5f7] px-2.5 py-1.5 text-sm font-bold text-[#963650]">
                      <Sparkles className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                      {categoryLabels[service.category]}
                    </span>

                    <span className="grid h-9 min-w-9 place-items-center rounded-full bg-[#f8edf1] px-2 text-sm font-bold text-[#963650] ring-1 ring-[#e7ccd4]">
                      {bookingsCount}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-bold leading-snug text-[#542531] transition-colors duration-300 group-hover:text-[#8e2445]">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#9b8189]">
                    {service.description}
                  </p>

                  {serviceBookings.length > 0 && (
                    <div className="mt-3 space-y-1.5 rounded-xl bg-[#fcf9fa] p-3 text-sm text-[#70565e]">
                      {serviceBookings.map((booking) => (
                        <div key={booking.id} className="flex items-center justify-between gap-2">
                          <span className="truncate font-bold">{booking.masterName}</span>
                          <span className="shrink-0 text-xs text-[#9b8189]">{booking.dateTime}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="relative mt-5 space-y-3 border-t border-[#f1e7ea] pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-base font-bold text-[#542531]">
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#f5eaf0] text-[#a33a58]">
                        <Tag className="h-4 w-4" />
                      </span>
                      {service.price}
                    </span>

                    <span className="flex items-center gap-1.5 rounded-lg bg-[#fcf9fa] px-2.5 py-2 text-sm font-bold text-[#7d6970]">
                      <Clock className="h-3.5 w-3.5 text-[#b7778b]" />
                      {service.duration}
                    </span>
                  </div>

                  <div className="max-h-20 overflow-hidden rounded-lg border border-[#f1e7ea] bg-[#fcf9fa] p-3 text-sm text-[#542531]">
                    {serviceBookings.length === 0 ? (
                      <p className="text-center text-[#9b8189]">
                        Hozircha bronlar yo‘q
                      </p>
                    ) : (
                      <div className="flex flex-col gap-2">
                        {serviceBookings.map((booking, idx) => (
                          <div
                            key={booking.id}
                            className={`flex items-center gap-2 rounded-lg p-2 text-sm font-medium transition-all duration-300 ${
                              idx === 0
                                ? 'bg-[#f5eaf0] text-[#a33a58]'
                                : 'hover:bg-[#f1e6e9] text-[#542531]'
                            }`}
                          >
                            <Clock className="h-4 w-4" />
                            <span>
                              {new Date(booking.dateTime).toLocaleString('uz-UZ', {
                                hour: 'numeric',
                                minute: 'numeric',
                                day: 'numeric',
                                month: 'numeric',
                                year: 'numeric',
                              })}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenModal(service.name)}
                    className="group/button flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#ead4da] bg-[#fbf4f6] text-sm font-bold text-[#963650] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8e2445] hover:bg-[#8e2445] hover:text-white hover:shadow-[0_10px_22px_rgba(142,36,69,.18)]"
                  >
                    <CalendarPlus className="h-4 w-4 transition-transform duration-300 group-hover/button:rotate-6" />
                    Bron qilish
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