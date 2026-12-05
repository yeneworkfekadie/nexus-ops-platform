export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (dateStr: string): string => {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const formatTime = (timeStr: string): string => {
  if (!timeStr) return '';
  const [hours, minutes] = timeStr.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
};

export const getStatusBadgeColor = (status: string): string => {
  switch (status) {
    case 'CONFIRMED':
    case 'PAID':
    case 'COMPLETED':
    case 'AVAILABLE':
      return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
    case 'IN_PROGRESS':
    case 'OCCUPIED':
    case 'PREPARATION':
      return 'bg-blue-500/15 text-blue-400 border-blue-500/30';
    case 'PENDING':
    case 'SCHEDULED':
    case 'SENT':
    case 'QUALITY_CHECK':
      return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
    case 'CANCELLED':
    case 'OVERDUE':
    case 'MAINTENANCE':
    case 'REFUNDED':
      return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
    default:
      return 'bg-slate-700/50 text-slate-300 border-slate-600/40';
  }
};
