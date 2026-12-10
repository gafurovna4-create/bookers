import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X } from 'lucide-react';
import type {  CreateBookingInput } from './dashboard/types/booking';

const bookingSchema = z.object({
  clientName: z
    .string()
    .min(2, 'Mijoz ismi kamida 2 ta harfdan iborat bo‘lsin'),
  phone: z
    .string()
    .min(9, 'Telefon raqamini to‘liq kiriting (masalan: +998 90 123 45 67)'),
  masterName: z.string().min(1, 'Masterni tanlang'),
  service: z.string().min(1, 'Xizmat turini tanlang'),
  date: z.string().min(1, 'Sanani tanlang'),
  time: z.string().min(1, 'Vaqtni tanlang'),
  status: z.enum(['pending', 'confirmed', 'cancelled']),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

interface AddBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddBooking: (data: CreateBookingInput) => Promise<void> | void;
  userRole?: 'admin' | 'master' | 'client';
  userName?: string;
  initialService?: string;
}

const MASTERS = [
  'Nilufar Azimova',
  'Madina Sobirova',
  'Sevara Yusupova',
  'Kamola Rustamova',
];

const SERVICES = [
  'Soch kesish va ukladka',
  'Soch bo‘yash (Airtouch)',
  'Manikyur (Gel-lak)',
  'Pedikyur SPA',
  'Kechki makiyaj',
  'Qosh va kiprik laminatsiyasi',
];

const SERVICE_DETAILS: Record<string, { price: string; duration: string }> = {
  'Soch kesish va ukladka': { price: '180 000 so‘m', duration: '60 daqiqa' },
  'Soch bo‘yash (Airtouch)': { price: '650 000 so‘m', duration: '180 daqiqa' },
  'Manikyur (Gel-lak)': { price: '150 000 so‘m', duration: '75 daqiqa' },
  'Pedikyur SPA': { price: '200 000 so‘m', duration: '90 daqiqa' },
  'Kechki makiyaj': { price: '300 000 so‘m', duration: '70 daqiqa' },
  'Qosh va kiprik laminatsiyasi': { price: '220 000 so‘m', duration: '60 daqiqa' },
};

export default function AddBookingModal({
  isOpen,
  onClose,
  onAddBooking,
  userRole,
  userName,
  initialService,
}: AddBookingModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      clientName: '',
      phone: '+998 ',
      masterName: '',
      service: '',
      date: '',
      time: '',
      status: 'pending',
    },
  });

  const service = useWatch({
    control: control,
    name: 'service',
    defaultValue: '',
  });

  useEffect(() => {
    if (!isOpen) return;

    setValue('status', 'pending');

    if (initialService) {
      setValue('service', initialService);
    }

    if (userRole === 'client' && userName) {
      setValue('clientName', userName);
    }

    if (userRole === 'master' && userName) {
      const matchedMaster = MASTERS.find((master) =>
        master.toLowerCase().includes(userName.toLowerCase()) ||
        userName.toLowerCase().includes(master.toLowerCase())
      );
      setValue('masterName', matchedMaster ?? userName);
    }
  }, [isOpen, userRole, userName, initialService, setValue]);

  if (!isOpen) return null;

  const handleClose = () => {
    reset();
    onClose();
  };

  const onSubmit = async (values: BookingFormValues) => {
    const matchedMaster = userRole === 'master' && userName
      ? MASTERS.find((master) =>
          master.toLowerCase().includes(userName.toLowerCase()) ||
          userName.toLowerCase().includes(master.toLowerCase())
        ) ?? userName
      : values.masterName;

    await onAddBooking({
      clientName: userRole === 'client' && userName ? userName : values.clientName.trim(),
      phone: values.phone.trim(),
      masterName: matchedMaster,
      service: values.service,
      dateTime: `${values.date} ${values.time}`,
      status: values.status,
    });
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-[#32121d]/55 backdrop-blur-md"
      />

      <div className="animate-scale-in relative z-10 w-full max-w-lg overflow-hidden rounded-[28px] border border-white/70 bg-white p-6 shadow-[0_24px_80px_rgba(74,20,38,.28)]">
        <div className="flex items-center justify-between border-b border-[#f1e6e9] pb-4">
          <div>
            <p className="mb-1 text-[10px] font-bold tracking-[.18em] text-[#b06d80] uppercase">
              {userRole === 'client' ? 'Bron qilish' : 'Yangi yozuv'}
            </p>
            <h2 className="font-serif text-xl font-bold text-[#542531]">
              {userRole === 'client' ? 'Bronni band qilish' : 'Yangi bron qo‘shish'}
            </h2>
            <p className="mt-1 text-xs text-[#9b8189]">
              {userRole === 'client' ? 'Xizmat va qulay vaqtni tanlang' : 'Mijoz va xizmat ma’lumotlarini kiriting'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Yopish"
            className="rounded-xl border border-[#eadde1] p-2 text-[#9b8189] transition hover:rotate-90 hover:border-[#d9b5c0] hover:bg-[#f8eff2] hover:text-[#7f1734]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tanlangan xizmat */}
        {service && SERVICE_DETAILS[service] && (
          <div className="relative overflow-hidden rounded-2xl border border-[#eadfe3] bg-[#fcf9fa] p-4">
            <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-[#f5e7eb] opacity-70" />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold tracking-[0.14em] text-[#a35a70] uppercase">Tanlangan xizmat</p>
                <h3 className="mt-1 font-serif text-lg font-bold text-[#542531]">{service}</h3>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-sm font-bold text-[#542531]">{SERVICE_DETAILS[service].price}</p>
                <p className="mt-1 text-xs font-medium text-[#9b8189]">{SERVICE_DETAILS[service].duration}</p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
          {/* Mijoz ismi */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Mijoz ismi
            </label>
            <input
              type="text"
              placeholder="Masalan: Malika Karimova"
              readOnly={userRole === 'client'}
              {...register('clientName')}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-rose-500 focus:outline-none"
            />
            {errors.clientName && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.clientName.message}
              </p>
            )}
          </div>

          {/* Telefon raqami */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Telefon raqami
            </label>
            <input
              type="tel"
              placeholder="+998 90 123 45 67"
              {...register('phone')}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-rose-500 focus:outline-none"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Master va Xizmat turi (yonma-yon) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Master
              </label>
              {userRole === 'master' ? (
                <>
                  <input type="hidden" {...register('masterName')} />
                  <input
                    type="text"
                    readOnly
                    value={MASTERS.find((master) =>
                      master.toLowerCase().includes((userName ?? '').toLowerCase()) ||
                      (userName ?? '').toLowerCase().includes(master.toLowerCase())
                    ) ?? userName ?? ''}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-bold text-slate-700"
                  />
                </>
              ) : (
                <select
                  {...register('masterName')}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-rose-500 focus:outline-none"
                >
                  <option value="">Masterni tanlang</option>
                  {MASTERS.map((master) => (
                    <option key={master} value={master}>{master}</option>
                  ))}
                </select>
              )}
              {errors.masterName && (
                <p className="mt-1 text-xl text-rose-600">
                  {errors.masterName.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Xizmat turi
              </label>
              <select
                {...register('service')}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-rose-500 focus:outline-none"
              >
                <option value="">Xizmatni tanlang</option>
                {SERVICES.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.service.message}
                </p>
              )}
            </div>
          </div>

          {/* Sana va Vaqt */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Sana
              </label>
              <input
                type="date"
                min={new Date().toISOString().slice(0, 10)}
                {...register('date')}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-rose-500 focus:outline-none"
              />
              {errors.date && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.date.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Vaqt
              </label>
              <input
                type="time"
                {...register('time')}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-rose-500 focus:outline-none"
              />
              {errors.time && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.time.message}
                </p>
              )}
            </div>
          </div>

          {/* Boshlang'ich holat */}
          {userRole === 'admin' && (
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Bron holati
              </label>
              <select
                {...register('status')}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-rose-500 focus:outline-none"
              >
                <option value="pending">Kutilmoqda</option>
                <option value="confirmed">Tasdiqlangan</option>
                <option value="cancelled">Bekor qilingan</option>
              </select>
            </div>
          )}

          {/* Tugmalar */}
          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-linear-to-r from-[#7f1734] to-[#b43e64] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(127,23,52,.22)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(127,23,52,.28)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'Saqlanmoqda...' : userRole === 'client' ? 'Bronni tasdiqlash' : 'Bronni saqlash'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}