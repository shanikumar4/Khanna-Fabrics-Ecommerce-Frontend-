/**
 * Returns Tailwind color classes for each order status
 */
export const getStatusColor = (status) => {
  const map = {
    Pending:    { bg: 'bg-amber-50',   text: 'text-amber-700',   border: 'border-amber-200' },
    Processing: { bg: 'bg-blue-50',    text: 'text-blue-700',    border: 'border-blue-200'  },
    Shipped:    { bg: 'bg-purple-50',  text: 'text-purple-700',  border: 'border-purple-200'},
    Delivered:  { bg: 'bg-green-50',   text: 'text-green-700',   border: 'border-green-200' },
    Cancelled:  { bg: 'bg-red-50',     text: 'text-red-700',     border: 'border-red-200'   },
    Paid:       { bg: 'bg-green-50',   text: 'text-green-700',   border: 'border-green-200' },
    Failed:     { bg: 'bg-red-50',     text: 'text-red-700',     border: 'border-red-200'   },
    Refunded:   { bg: 'bg-orange-50',  text: 'text-orange-700',  border: 'border-orange-200'},
  };
  return map[status] || { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200' };
};

export default getStatusColor;
