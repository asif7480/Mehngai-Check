import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Package, Layers, Users, Clock, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { getAdminStats } from '../../api/admin.api';
import { PageSpinner } from '../../components/ui/Spinner';
import Card from '../../components/ui/Card';

export default function AdminDashboard() {
  const { data: statsRes, isLoading } = useQuery({
    queryKey: ['adminStats'],
    queryFn: getAdminStats,
  });

  const stats = statsRes?.data;

  if (isLoading) return <PageSpinner />;

  const statCards = [
    { label: 'Products', value: stats?.totalProducts, icon: Package, color: 'text-emerald-600 bg-emerald-50', link: '/admin/products' },
    { label: 'Categories', value: stats?.totalCategories, icon: Layers, color: 'text-blue-600 bg-blue-50', link: '/admin/categories' },
    { label: 'Users', value: stats?.totalUsers, icon: Users, color: 'text-slate-600 bg-slate-100', link: '/admin/users' },
    { label: 'Pending Prices', value: stats?.pendingPrices, icon: Clock, color: 'text-amber-600 bg-amber-50', link: '/admin/prices' },
    { label: 'Approved Prices', value: stats?.approvedPrices, icon: CheckCircle, color: 'text-emerald-600 bg-emerald-50', link: '/admin/prices' },
    { label: 'Rejected Prices', value: stats?.rejectedPrices, icon: XCircle, color: 'text-red-600 bg-red-50', link: '/admin/prices' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800 font-[var(--font-heading)]">
          Admin Dashboard
        </h1>
        <p className="text-slate-500 mt-1">Manage MehngaiCheck platform data.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {statCards.map((stat) => (
          <Link key={stat.label} to={stat.link}>
            <Card hover>
              <Card.Body>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                    <p className="text-3xl font-bold text-slate-800 mt-1">{stat.value ?? 0}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-2xl ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="mt-3 flex items-center text-xs text-emerald-600 font-medium">
                  View details <ArrowRight className="w-3 h-3 ml-1" />
                </div>
              </Card.Body>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <Card.Header>
          <h3 className="font-bold text-slate-800">Quick Actions</h3>
        </Card.Header>
        <Card.Body>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link to="/admin/prices" className="flex items-center gap-3 p-4 rounded-xl bg-amber-50 hover:bg-amber-100 transition-colors">
              <Clock className="w-5 h-5 text-amber-600" />
              <div>
                <p className="text-sm font-semibold text-slate-800">Review Prices</p>
                <p className="text-xs text-slate-500">{stats?.pendingPrices || 0} pending</p>
              </div>
            </Link>
            <Link to="/admin/products" className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 transition-colors">
              <Package className="w-5 h-5 text-emerald-600" />
              <div>
                <p className="text-sm font-semibold text-slate-800">Manage Products</p>
                <p className="text-xs text-slate-500">{stats?.totalProducts || 0} total</p>
              </div>
            </Link>
            <Link to="/admin/categories" className="flex items-center gap-3 p-4 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors">
              <Layers className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-semibold text-slate-800">Manage Categories</p>
                <p className="text-xs text-slate-500">{stats?.totalCategories || 0} total</p>
              </div>
            </Link>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}
