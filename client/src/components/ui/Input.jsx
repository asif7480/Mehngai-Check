import { forwardRef } from 'react';

const Input = forwardRef(({ label, error, id, className = '', ...props }, ref) => {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label htmlFor={id} className="block text-xs font-bold uppercase tracking-wider text-slate-500">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          id={id}
          className={`
            w-full px-4 py-3 rounded-xl
            border border-slate-200/80
            bg-white text-slate-800
            placeholder:text-slate-400
            transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
            focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10
            shadow-sm shadow-slate-100/50
            ${error ? 'border-red-400 focus:border-red-500 focus:ring-red-500/10' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="text-xs text-red-600 font-medium mt-1 flex items-center gap-1 animate-fade-in">
          ⚠️ {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
