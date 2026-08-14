import { Loader2 } from 'lucide-react';

const variants = {
  primary: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/25 active:scale-[0.98]',
  secondary: 'bg-slate-100 hover:bg-slate-200 text-slate-700 active:scale-[0.98]',
  danger: 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/10 active:scale-[0.98]',
  outline: 'border border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/50 text-slate-700 hover:text-emerald-700 active:scale-[0.98]',
  ghost: 'text-slate-600 hover:bg-slate-100/80 active:scale-[0.98]',
  white: 'bg-white hover:bg-emerald-50 text-emerald-900 shadow-lg active:scale-[0.98]',
};

const sizes = {
  sm: 'px-3.5 py-1.5 text-xs font-semibold rounded-xl',
  md: 'px-5 py-2.5 text-sm font-semibold rounded-xl',
  lg: 'px-6.5 py-3.5 text-base font-semibold rounded-2xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2
        transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
        focus:outline-none focus:ring-4 focus:ring-emerald-500/15
        disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100 disabled:shadow-none
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin text-current" />}
      {children}
    </button>
  );
}
