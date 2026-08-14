import { useQuery } from '@tanstack/react-query';
import { CheckCircle, Clock, XCircle, Send, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { getMySubmissions } from '../api/prices.api';
import { formatPrice, formatDate, getStatusColor } from '../lib/utils';
import { PageSpinner } from '../components/ui/Spinner';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';

export default function Dashboard() {
  const { user } = useAuth();

  const { data: submissionsRes, isLoading } = useQuery({
    queryKey: ['mySubmissions'],
    queryFn: () => getMySubmissions({ limit: 50 }),
  });

  const submissions = submissionsRes?.data || [];
  const total = submissionsRes?.total || 0;
  const approved = submissions.filter(s => s.status === 'approved').length;
  const pending = submissions.filter(s => s.status === 'pending').length;
  const rejected = submissions.filter(s => s.status === 'rejected').length;

  if (isLoading) return <PageSpinner />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12 animate-fade-in space-y-8">
      {/* Header Profile Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight font-[var(--font-heading)]">
            Welcome, {user?.name} 👋
          </h1>
          <p className="text-slate-400 text-sm mt-1">Check and monitor your crowdsourced price reports.</p>
        </div>
        <Link to="/submit-price">
          <Button size="md" className="flex items-center gap-1.5 shadow-md">
            <Plus className="w-4 h-4" /> Share New Price
          </Button>
        </Link>
      </div>

      {/* Grid Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="rounded-2xl border border-slate-100/50">
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Total Submissions</p>
              <p className="text-2xl font-black text-slate-700 mt-1">{total}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-500 flex items-center justify-center">
              <Send className="w-4 h-4" />
            </div>
          </Card.Body>
        </Card>
        <Card className="rounded-2xl border border-slate-100/50">
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-emerald-600">Approved Reports</p>
              <p className="text-2xl font-black text-emerald-700 mt-1">{approved}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle className="w-4 h-4" />
            </div>
          </Card.Body>
        </Card>
        <Card className="rounded-2xl border border-slate-100/50">
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-amber-600">Pending Review</p>
              <p className="text-2xl font-black text-amber-700 mt-1">{pending}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </Card.Body>
        </Card>
        <Card className="rounded-2xl border border-slate-100/50">
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-red-600">Flagged / Rejected</p>
              <p className="text-2xl font-black text-red-700 mt-1">{rejected}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
              <XCircle className="w-4 h-4" />
            </div>
          </Card.Body>
        </Card>
      </div>

      {/* Submissions List Card */}
      <Card className="rounded-3xl shadow-sm border border-slate-100/80">
        <Card.Header className="px-6 py-5 flex items-center justify-between">
          <h3 className="font-extrabold text-slate-800 text-lg font-[var(--font-heading)]">My Price Submissions</h3>
        </Card.Header>
        <div className="overflow-x-auto">
          {submissions.length === 0 ? (
            <EmptyState
              icon={Send}
              title="No submissions reported yet"
              message="Reported prices appear here once submitted. Select a product to report."
              action={
                <Link to="/submit-price">
                  <Button size="sm">Report First Price</Button>
                </Link>
              }
            />
          ) : (
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-100/60 bg-slate-50/50 text-slate-500 font-bold">
                  <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider">Product details</th>
                  <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider">Neighbourhood</th>
                  <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider">Submitted price</th>
                  <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3.5 text-xs font-bold uppercase tracking-wider">Date reported</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub) => (
                  <tr key={sub._id} className="border-b border-slate-100/40 hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4.5">
                      <p className="font-semibold text-slate-850">{sub.product?.name}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{sub.product?.quantity} {sub.product?.unit}</p>
                    </td>
                    <td className="px-6 py-4.5 text-slate-600 font-medium">{sub.area}, {sub.city}</td>
                    <td className="px-6 py-4.5 font-bold text-slate-800">{formatPrice(sub.price)}</td>
                    <td className="px-6 py-4.5">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold ${getStatusColor(sub.status)} border`}>
                        {sub.status}
                      </span>
                    </td>
                    <td className="px-6 py-4.5 text-slate-500 text-xs font-medium">{formatDate(sub.submittedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </Card>
    </div>
  );
}
