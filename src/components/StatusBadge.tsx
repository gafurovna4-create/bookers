import type { BookingStatus, StatusBadgeProps } from './dashboard/types/booking';
import { STATUS_LABELS } from './dashboard/services/bookingServices';

const statusStyles: Record<BookingStatus, string> = {
  pending: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  confirmed: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  cancelled: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  completed: 'bg-blue-50 text-blue-700 ring-blue-600/20',
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusStyles[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}