/**
 * Format ISO date string as "12 May 2025"
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  return new Intl.DateTimeFormat('en-IN', {
    day:   'numeric',
    month: 'long',
    year:  'numeric',
  }).format(new Date(dateStr));
};

/**
 * Format as "12 May '25"
 */
export const formatDateShort = (dateStr) => {
  if (!dateStr) return '';
  return new Intl.DateTimeFormat('en-IN', {
    day:   'numeric',
    month: 'short',
    year:  '2-digit',
  }).format(new Date(dateStr));
};

export default formatDate;
