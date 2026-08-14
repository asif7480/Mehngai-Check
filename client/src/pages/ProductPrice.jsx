import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { MapPin, BarChart3, Clock, ArrowLeft, Edit2, AlertCircle } from 'lucide-react';
import { getProduct } from '../api/products.api';
import { comparePrices } from '../api/prices.api';
import { formatPrice } from '../lib/utils';
import { PageSpinner } from '../components/ui/Spinner';
import { usePersistentLocation } from '../hooks/usePersistentLocation';
import Card from '../components/ui/Card';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import PriceRangeBar from '../components/price/PriceRangeBar';
import PriceCheckForm from '../components/price/PriceCheckForm';
import PriceVerdict from '../components/price/PriceVerdict';
import InsufficientData from '../components/price/InsufficientData';

export default function ProductPrice() {
  const { id } = useParams();
  const { city, area, setLocation, cities, getAreasForCity } = usePersistentLocation();
  const [isChangingLocation, setIsChangingLocation] = useState(false);
  const [verdict, setVerdict] = useState(null);
  const [checkLoading, setCheckLoading] = useState(false);

  const { data: productRes, isLoading: productLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct(id),
  });

  const { data: statsRes, isLoading: statsLoading } = useQuery({
    queryKey: ['priceStats', id, city, area],
    queryFn: () => comparePrices(id, { city, area }),
    enabled: !!city && !!area,
  });

  const product = productRes?.data;
  const stats = statsRes?.data;

  useEffect(() => {
    setVerdict(null);
  }, [city, area]);

  const handleCheckPrice = async (price) => {
    setCheckLoading(true);
    try {
      const result = await comparePrices(id, { city, area, price });
      setVerdict(result.data);
    } catch {
      setVerdict(null);
    } finally {
      setCheckLoading(false);
    }
  };

  const handleCityChange = (e) => {
    setLocation(e.target.value, '');
  };

  const handleAreaChange = (e) => {
    setLocation(city, e.target.value);
    setIsChangingLocation(false);
  };

  if (productLoading) return <PageSpinner />;
  if (!product) return <div className="text-center py-20 text-slate-500">Product not found.</div>;

  const showLocationSelector = !city || !area || isChangingLocation;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 md:py-12 animate-fade-in space-y-6">
      {/* Back button */}
      <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-emerald-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Search
      </Link>

      {/* Product Title Card */}
      <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg border border-emerald-100 uppercase tracking-wider">
            {product.category?.name}
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight font-[var(--font-heading)]">
            {product.name}
          </h1>
          <p className="text-slate-500 text-sm font-medium">
            Quantity: <strong className="text-slate-800">{product.quantity} {product.unit}</strong>
            {product.brand && ` · Brand: ${product.brand}`}
          </p>
        </div>

        <Link to="/submit-price">
          <Button variant="outline" className="w-full md:w-auto shadow-sm">
            Report a Price
          </Button>
        </Link>
      </div>

      {/* Location card */}
      <Card className="rounded-3xl shadow-sm overflow-visible">
        <Card.Body className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-4 h-4 text-emerald-600 animate-pulse" />
              <span>Location Context</span>
            </div>
            {city && area && !showLocationSelector && (
              <button
                onClick={() => setIsChangingLocation(true)}
                className="text-xs text-emerald-600 hover:text-emerald-700 font-bold uppercase tracking-wider flex items-center gap-1"
              >
                <Edit2 className="w-3.5 h-3.5" /> Edit
              </button>
            )}
          </div>

          {showLocationSelector ? (
            <div className="space-y-4 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  id="prod-city"
                  label="Select City"
                  placeholder="Choose City"
                  options={cities}
                  value={city}
                  onChange={handleCityChange}
                />
                <Select
                  id="prod-area"
                  label="Select Neighbourhood"
                  placeholder="Choose Area"
                  options={getAreasForCity(city)}
                  value={area}
                  onChange={handleAreaChange}
                  disabled={!city}
                />
              </div>
              {isChangingLocation && (
                <div className="flex justify-end">
                  <Button variant="ghost" size="sm" onClick={() => setIsChangingLocation(false)}>
                    Keep Current Location
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-slate-50/50 border border-slate-100 p-4 rounded-2xl flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Active Neighbourhood</p>
                <p className="text-xl font-black text-slate-800 mt-1">{area}, {city}</p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center text-lg font-bold">
                📍
              </div>
            </div>
          )}
        </Card.Body>
      </Card>

      {/* Comparisons */}
      {city && area && !showLocationSelector && (
        <div className="space-y-6">
          {statsLoading ? (
            <Card className="rounded-3xl">
              <Card.Body>
                <div className="animate-pulse-soft text-center py-16 text-slate-400 text-sm font-semibold">
                  Checking database for local price submissions...
                </div>
              </Card.Body>
            </Card>
          ) : stats?.insufficientData ? (
            <InsufficientData
              submissionCount={stats.submissionCount}
              productName={`${product.name} (${product.quantity}${product.unit})`}
              area={area}
              city={city}
            />
          ) : stats ? (
            <div className="space-y-6 animate-fade-in">
              {/* Verdict Result */}
              {verdict && <PriceVerdict data={verdict} />}

              {/* Price Checker input form */}
              <Card className="rounded-3xl shadow-sm border-emerald-100">
                <Card.Body className="space-y-4">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-800 font-[var(--font-heading)]">Compare your price</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Input what you are being charged to evaluate typical local rates.</p>
                  </div>
                  <PriceCheckForm onSubmit={handleCheckPrice} loading={checkLoading} />
                </Card.Body>
              </Card>

              {/* Stats Range visualizer & details grid */}
              <Card className="rounded-3xl shadow-sm">
                <Card.Body className="space-y-6">
                  <div>
                    <h3 className="font-extrabold text-slate-800 flex items-center gap-2 text-base font-[var(--font-heading)]">
                      <BarChart3 className="w-4 h-4 text-emerald-600" /> Pricing Distribution
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">Range derived from recent crowdsourced buyer reports.</p>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100/50">
                    <PriceRangeBar
                      minimum={stats.minimum}
                      maximum={stats.maximum}
                      median={stats.median}
                      submittedPrice={verdict?.submittedPrice}
                    />
                  </div>

                  {/* Pricing metrics grid */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Min Rate</p>
                      <p className="text-lg font-black text-slate-700 mt-1">{formatPrice(stats.minimum)}</p>
                    </div>
                    <div className="text-center p-3.5 bg-emerald-50 rounded-2xl border border-emerald-100">
                      <p className="text-[10px] uppercase font-bold tracking-wider text-emerald-600">Local Median</p>
                      <p className="text-lg font-black text-emerald-800 mt-1">{formatPrice(stats.median)}</p>
                    </div>
                    <div className="text-center p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Max Rate</p>
                      <p className="text-lg font-black text-slate-700 mt-1">{formatPrice(stats.maximum)}</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400 pt-3 border-t border-slate-100 gap-2">
                    <span>Verified Price Reports: <strong>{stats.submissionCount} submissions</strong></span>
                    {stats.hasSeedData && (
                      <span className="text-amber-600 font-medium flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" /> Contains platform test data
                      </span>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
