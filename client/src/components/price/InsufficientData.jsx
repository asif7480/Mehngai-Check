import { AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';

export default function InsufficientData({ submissionCount, productName, area, city }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center animate-fade-in">
      <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center mx-auto mb-4">
        <AlertTriangle className="w-7 h-7 text-amber-500" />
      </div>
      <h4 className="text-lg font-bold text-slate-800 mb-2 font-[var(--font-heading)]">
        Not enough local data yet
      </h4>
      <p className="text-sm text-slate-600 mb-1">
        We currently have <strong>{submissionCount}</strong> approved price submission{submissionCount !== 1 ? 's' : ''}
        {productName && <> for <strong>{productName}</strong></>}
        {area && city && <> in <strong>{area}, {city}</strong></>}.
      </p>
      <p className="text-sm text-slate-500 mb-6">
        We need at least 5 submissions to provide reliable price comparisons.
      </p>
      <Link to="/submit-price">
        <Button variant="outline" size="sm">
          Submit Your Price to Help
        </Button>
      </Link>
    </div>
  );
}
