/**
 * Format a number as Indian Rupees
 * @param {number} amount
 * @returns {string} e.g. "₹1,499"
 */
export const formatCurrency = (amount) => {
  if (amount == null || isNaN(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style:    'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export default formatCurrency;
