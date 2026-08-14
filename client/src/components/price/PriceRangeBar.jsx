import { formatPrice } from '../../lib/utils';

export default function PriceRangeBar({ minimum, maximum, median, submittedPrice }) {
  if (!minimum || !maximum) return null;

  const range = maximum - minimum || 1;
  const medianPos = ((median - minimum) / range) * 100;
  const pricePos = submittedPrice ? ((submittedPrice - minimum) / range) * 100 : null;

  // Clamp positions
  const clamp = (val) => Math.max(0, Math.min(100, val));

  return (
    <div className="space-y-3">
      <div className="flex justify-between text-sm">
        <span className="text-slate-500">{formatPrice(minimum)}</span>
        <span className="text-slate-500">{formatPrice(maximum)}</span>
      </div>

      <div className="relative h-3 bg-slate-100 rounded-full overflow-visible">
        {/* Gradient bar */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-300 via-emerald-400 to-amber-400" />

        {/* Median marker */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-3 border-emerald-600 rounded-full shadow-md z-10"
          style={{ left: `${clamp(medianPos)}%`, transform: 'translate(-50%, -50%)' }}
          title={`Median: ${formatPrice(median)}`}
        />

        {/* Submitted price marker */}
        {pricePos !== null && (
          <div
            className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-amber-500 border-2 border-white rounded-full shadow-lg z-20"
            style={{ left: `${clamp(pricePos)}%`, transform: 'translate(-50%, -50%)' }}
            title={`Your price: ${formatPrice(submittedPrice)}`}
          />
        )}
      </div>

      <div className="flex justify-between items-center text-xs">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-white border-2 border-emerald-600 inline-block" />
          <span className="text-slate-500">Median: {formatPrice(median)}</span>
        </div>
        {submittedPrice && (
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
            <span className="text-slate-500">Your price: {formatPrice(submittedPrice)}</span>
          </div>
        )}
      </div>
    </div>
  );
}
