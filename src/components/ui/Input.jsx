import { forwardRef } from 'react';

/**
 * @param {{ label: string, error?: string, icon?: React.ReactNode, className?: string }} props
 */
const Input = forwardRef(({ label, error, icon, className = '', id, ...props }, ref) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="text-label text-bark-medium">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute inset-y-0 left-3 flex items-center text-bark-light pointer-events-none">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`w-full bg-white border ${error ? 'border-danger' : 'border-border'} rounded-lg px-4 py-3 text-sm text-bark placeholder:text-bark-light font-body transition-colors focus:outline-none focus:ring-2 ${error ? 'focus:ring-danger/30' : 'focus:ring-terracotta/30'} focus:border-terracotta ${icon ? 'pl-10' : ''}`}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-danger font-body" role="alert">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
