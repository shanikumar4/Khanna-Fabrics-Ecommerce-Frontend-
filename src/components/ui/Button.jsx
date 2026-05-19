import { cloneElement } from 'react';

const sizeClasses = {
  sm:   'px-4 py-2 text-sm rounded-md',
  md:   'px-6 py-3 text-sm rounded-lg',
  lg:   'px-8 py-4 text-base rounded-lg',
  full: 'px-6 py-4 text-sm rounded-lg w-full',
};

const variantClasses = {
  primary:   'bg-terracotta text-white hover:bg-terracotta-light active:scale-[0.98]',
  outline:   'border border-terracotta text-terracotta hover:bg-terracotta hover:text-white active:scale-[0.98]',
  ghost:     'text-bark-medium hover:bg-cream-dark hover:text-bark',
  secondary: 'bg-cream-dark text-bark hover:bg-border',
  whatsapp:  'bg-[#25D366] text-white hover:bg-[#22c05c] rounded-full',
  danger:    'bg-danger text-white hover:opacity-90',
  gold:      'bg-gold text-white hover:bg-gold-light',
};

/**
 * @param {{ variant?: string, size?: string, loading?: boolean, className?: string, children: React.ReactNode }} props
 */
const Button = ({
  variant   = 'primary',
  size      = 'md',
  loading   = false,
  disabled  = false,
  className = '',
  children,
  ...props
}) => {
  return (
    <button
      className={`btn-base ${sizeClasses[size] || sizeClasses.md} ${variantClasses[variant] || variantClasses.primary} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <svg className="animate-spin h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          <span>Please wait…</span>
        </>
      ) : children}
    </button>
  );
};

export default Button;
