import { MinusIcon, PlusIcon } from '@heroicons/react/24/outline';

/**
 * @param {{ value: number, onChange: (n: number) => void, min?: number, max?: number }} props
 */
const QuantityStepper = ({ value, onChange, min = 1, max = 99, className = '' }) => {
  return (
    <div
      className={`inline-flex items-center border border-border rounded-lg overflow-hidden ${className}`}
      role="group"
      aria-label="Quantity selector"
    >
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="px-3 py-2.5 hover:bg-cream-dark disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        <MinusIcon className="w-3.5 h-3.5 text-bark-medium" />
      </button>
      <span className="px-4 py-2 text-sm font-body font-medium text-bark min-w-[3rem] text-center select-none">
        {value}
      </span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="px-3 py-2.5 hover:bg-cream-dark disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        <PlusIcon className="w-3.5 h-3.5 text-bark-medium" />
      </button>
    </div>
  );
};

export default QuantityStepper;
