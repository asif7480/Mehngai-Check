import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { CheckCircle, XCircle, Clock, Filter } from 'lucide-react';
import { getAdminPrices, approvePrice, rejectPrice } from '../../api/admin.api';
import { formatPrice, formatDate, getStatusColor } from '../../lib/utils';
import { PageSpinner } from '../../components/ui/Spinner';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';

export default function AdminPrices() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState('pending');

  const { data: pricesRes, isLoading } = useQuery({
    queryKey: ['adminPrices', statusFilter],
    queryFn: () => getAdminPrices({ status: statusFilter || undefined, limit: 50 }),
  });

  const approveMutation = useMutation({
    mutationFn: approvePrice,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminPrices'] });
      queryClient.invalidateQueries({ queryKey: ['adminStats'] });
      toast.success('Price approved!');
    },
    onError: (e) => toast.error(e.response?.data?.message || 'Failed'),
  });

  const rejectMutation = useMutation({
    mutationFn: rejectPrice,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminPrices'] });
      queryClient.invalidateQueries({ queryKey: ['adminStats'] });
      toast.success('Price rejected.');
    },
    onError: (e) => toast.error(e.response?.data?.message || 'Failed'),
  });

  const submissions = pricesRes?.data || [];

  const filters = [
    { value: 'pending', label: 'Pending', icon: Clock },
    { value: 'approved', label: 'Approved', icon: CheckCircle },
    { value: 'rejected', label: 'Rejected', icon: XCircle },
    { value: '', label: 'All', icon: Filter },
  ];

  if (isLoading) return <PageSpinner />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800 font-[var(--font-heading)]">Price Submissions</h1>
        <p className="text-slate-500 mt-1">Review and manage user-submitted prices.</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setStatusFilter(f.value)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap
              ${statusFilter === f.value
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }
            `}
          >
            <f.icon className="w-4 h-4" />
            {f.label}
          </button>
        ))}
      </div>

      <Card>
        <div className="overflow-x-auto">
          {submissions.length === 0 ? (
            <EmptyState
              icon={Clock}
              title={`No ${statusFilter || ''} submissions`}
              message="No price submissions found matching the current filter."
            />
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Product</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">User</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Location</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Price</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Shop</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Date</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Status</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub) => (
                  <tr key={sub._id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3.5">
                      <p className="font-medium text-slate-800">{sub.product?.name}</p>
                      <p className="text-xs text-slate-400">{sub.product?.quantity} {sub.product?.unit}</p>
                    </td>
                    <td className="px-6 py-3.5">
                      <p className="text-slate-700">{sub.submittedBy?.name}</p>
                      <p className="text-xs text-slate-400">{sub.submittedBy?.email}</p>
                    </td>
                    <td className="px-6 py-3.5 text-slate-600">{sub.area}, {sub.city}</td>
                    <td className="px-6 py-3.5 font-semibold text-slate-800">{formatPrice(sub.price)}</td>
                    <td className="px-6 py-3.5 text-slate-500">{sub.shopName || '—'}</td>
                    <td className="px-6 py-3.5 text-slate-500">{formatDate(sub.submittedAt)}</td>
                    <td className="px-6 py-3.5">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${getStatusColor(sub.status)}`}>
                        {sub.status}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      {sub.status === 'pending' && (
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => approveMutation.mutate(sub._id)}
                            disabled={approveMutation.isPending}
                            className="p-2 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="Approve"
                          >
                            <CheckCircle className="w-4 h-4 text-emerald-600" />
                          </button>
                          <button
                            onClick={() => rejectMutation.mutate(sub._id)}
                            disabled={rejectMutation.isPending}
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                            title="Reject"
                          >
                            <XCircle className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      )}
                    </td>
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
