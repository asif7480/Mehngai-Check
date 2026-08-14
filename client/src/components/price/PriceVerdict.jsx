import { getVerdictColor, formatPrice } from '../../lib/utils';

export default function PriceVerdict({ data }) {
  if (!data || data.insufficientData) return null;

  const colors = getVerdictColor(data.verdict);

  return (
    <div className={`rounded-2xl border-2 ${colors.border} ${colors.bg} p-6 animate-slide-up`}>
      <div className="flex items-start gap-3">
        <span className="text-2xl">{colors.icon}</span>
        <div className="flex-1">
          <h4 className={`text-lg font-bold ${colors.text} font-[var(--font-heading)]`}>
            {data.label}
          </h4>
          <p className={`text-sm mt-1 ${colors.text} opacity-80`}>
            {data.message}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-white/60 rounded-xl p-3">
              <p className="text-xs text-slate-500 mb-0.5">Your Price</p>
              <p className="text-lg font-bold text-slate-800">{formatPrice(data.submittedPrice)}</p>
            </div>
            <div className="bg-white/60 rounded-xl p-3">
              <p className="text-xs text-slate-500 mb-0.5">Local Median</p>
              <p className="text-lg font-bold text-slate-800">{formatPrice(data.median)}</p>
            </div>
          </div>

          <p className="text-xs text-slate-500 mt-3">
            Based on {data.submissionCount} approved submission{data.submissionCount !== 1 ? 's' : ''}.
            {data.hasSeedData && ' Includes demo/seed data.'}
          </p>
        </div>
      </div>
    </div>
  );
}
