/**
 * Format a number as Pakistani Rupees
 */
export const formatPrice = (price) => {
  if (price == null) return 'N/A';
  return `Rs. ${Number(price).toLocaleString('en-PK', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
};

/**
 * Format a date string into a readable format
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A';
  return new Date(dateStr).toLocaleDateString('en-PK', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Get status badge color classes
 */
export const getStatusColor = (status) => {
  switch (status) {
    case 'approved':
      return 'bg-emerald-100 text-emerald-700';
    case 'pending':
      return 'bg-amber-100 text-amber-700';
    case 'rejected':
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-slate-100 text-slate-700';
  }
};

/**
 * Get verdict color classes
 */
export const getVerdictColor = (verdict) => {
  switch (verdict) {
    case 'TYPICAL':
      return { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', icon: '✅' };
    case 'BELOW_TYPICAL':
      return { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', icon: '💰' };
    case 'ABOVE_TYPICAL':
      return { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', icon: '⚠️' };
    case 'ANOMALY':
      return { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', icon: '🚨' };
    default:
      return { bg: 'bg-slate-50', border: 'border-slate-200', text: 'text-slate-700', icon: 'ℹ️' };
  }
};

/**
 * Truncate text with ellipsis
 */
export const truncate = (str, len = 30) => {
  if (!str) return '';
  return str.length > len ? str.substring(0, len) + '...' : str;
};
