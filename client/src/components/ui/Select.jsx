import { forwardRef, useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const Select = forwardRef(({ label, error, id, options = [], placeholder, className = '', onChange, ...props }, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedVal, setSelectedVal] = useState('');
  const containerRef = useRef(null);
  const nativeSelectRef = useRef(null);

  // Combine forwarded ref and local ref
  const setRefs = (element) => {
    nativeSelectRef.current = element;
    if (typeof ref === 'function') {
      ref(element);
    } else if (ref) {
      ref.current = element;
    }
  };

  // Sync selectedVal with the native select value on mount and after render updates
  useEffect(() => {
    if (nativeSelectRef.current) {
      setSelectedVal(nativeSelectRef.current.value || '');
    }
  });

  // Handle clicking outside to close the dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (val) => {
    if (nativeSelectRef.current) {
      nativeSelectRef.current.value = val;
      // Dispatch a native change event to trigger React Hook Form's event listener
      const event = new Event('change', { bubbles: true });
      nativeSelectRef.current.dispatchEvent(event);
    }
    setIsOpen(false);
  };

  const handleNativeChange = (e) => {
    setSelectedVal(e.target.value);
    if (onChange) {
      onChange(e);
    }
  };

  const selectedOption = options.find(opt => String(opt.value) === String(selectedVal));
  const displayLabel = selectedOption ? selectedOption.label : (placeholder || 'Select option');

  return (
    <div ref={containerRef} className={`space-y-1.5 w-full relative ${isOpen ? 'z-30' : 'z-10'}`}>
      {label && (
        <label htmlFor={id} className="block text-xs font-bold uppercase tracking-wider text-slate-500">
          {label}
        </label>
      )}

      {/* Custom dropdown trigger button */}
      <button
        type="button"
        id={id}
        onClick={() => setIsOpen(!isOpen)}
        disabled={props.disabled}
        className={`
          w-full px-4 py-3 rounded-xl
          border border-slate-200/80
          bg-white text-slate-800 text-left
          flex items-center justify-between
          transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
          focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10
          shadow-sm shadow-slate-100/50 cursor-pointer
          disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed
          ${error ? 'border-red-400 focus:border-red-500 focus:ring-red-500/10' : ''}
          ${className}
        `}
      >
        <span className="truncate">{displayLabel}</span>
        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Hidden Native Select to keep compatibility with React Hook Form and browser behaviors */}
      <select
        ref={setRefs}
        onChange={handleNativeChange}
        className="sr-only"
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {/* Custom options overlay matching the premium theme */}
      {isOpen && !props.disabled && (
        <div className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-100 rounded-xl shadow-lg z-50 py-1 max-h-60 overflow-y-auto animate-slide-up text-slate-800">
          {placeholder && (
            <button
              type="button"
              onClick={() => handleSelect('')}
              className="w-full px-4 py-2.5 text-left text-sm text-slate-400 hover:bg-slate-50 transition-colors"
            >
              {placeholder}
            </button>
          )}
          {options.map((opt) => {
            const isSelected = String(opt.value) === String(selectedVal);
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleSelect(opt.value)}
                className={`
                  w-full px-4 py-2.5 text-left text-sm transition-colors flex items-center justify-between
                  ${isSelected
                    ? 'bg-emerald-50 text-emerald-700 font-semibold'
                    : 'text-slate-700 hover:bg-emerald-50/50 hover:text-emerald-850'
                  }
                `}
              >
                <span>{opt.label}</span>
                {isSelected && <span className="text-xs text-emerald-600">✓</span>}
              </button>
            );
          })}
        </div>
      )}

      {error && (
        <p className="text-xs text-red-600 font-medium mt-1 flex items-center gap-1 animate-fade-in">
          ⚠️ {error}
        </p>
      )}
    </div>
  );
});

Select.displayName = 'Select';
export default Select;
