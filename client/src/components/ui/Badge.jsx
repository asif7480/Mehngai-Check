const colorMap = {
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  amber: 'bg-amber-50 text-amber-700 border-amber-100',
  red: 'bg-red-50 text-red-700 border-red-100',
  blue: 'bg-blue-50 text-blue-700 border-blue-100',
  slate: 'bg-slate-50 text-slate-700 border-slate-200',
  green: 'bg-emerald-50 text-emerald-700 border-emerald-100',
};

export default function Badge({ children, color = 'slate', className = '' }) {
  return (
    <span className={`
      inline-flex items-center px-3 py-1 rounded-lg
      text-xs font-semibold border
      ${colorMap[color] || colorMap.slate}
      ${className}
    `}>
      {children}
    </span>
  );
}
