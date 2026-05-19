const variantMap = {
  new:        'bg-emerald-100 text-emerald-800 border border-emerald-200',
  sale:       'bg-terracotta/10 text-terracotta border border-terracotta/20',
  bestseller: 'bg-gold/10 text-gold-dark border border-gold/20',
  featured:   'bg-bark/10 text-bark border border-bark/20',
  info:       'bg-blue-50 text-blue-700 border border-blue-200',
  success:    'bg-green-50 text-green-700 border border-green-200',
  error:      'bg-red-50 text-red-700 border border-red-200',
};

/**
 * @param {{ variant?: string, label?: string, className?: string }} props
 */
const Badge = ({ variant = 'new', label, className = '', children }) => {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-body font-semibold tracking-widest uppercase ${variantMap[variant] || variantMap.info} ${className}`}
    >
      {label || children}
    </span>
  );
};

export default Badge;
