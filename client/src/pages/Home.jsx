import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Search, ArrowRight, TrendingUp, MapPin, Users, ShieldCheck, Edit2, Package, Sparkles } from 'lucide-react';
import ProductSearch from '../components/product/ProductSearch';
import ProductCard from '../components/product/ProductCard';
import { PageSpinner } from '../components/ui/Spinner';
import { getProducts } from '../api/products.api';
import { usePersistentLocation } from '../hooks/usePersistentLocation';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { useState } from 'react';

export default function Home() {
  const { city, area, setLocation, cities, getAreasForCity } = usePersistentLocation();
  const [showLocationPicker, setShowLocationPicker] = useState(!city || !area);

  const { data: productsData, isLoading } = useQuery({
    queryKey: ['products', { limit: 12 }],
    queryFn: () => getProducts({ limit: 12 }),
  });

  const steps = [
    { icon: Search, title: 'Find Any Product', desc: 'Type in any staple food or item name.' },
    { icon: MapPin, title: 'Choose Area', desc: 'Specify your city and neighbourhood.' },
    { icon: TrendingUp, title: 'Compare Price', desc: 'Check if you are charged fair market rates.' },
    { icon: ShieldCheck, title: 'Avoid Overpaying', desc: 'Know typical local pricing immediately.' },
  ];

  const handleCityChange = (e) => {
    setLocation(e.target.value, '');
  };

  const handleAreaChange = (e) => {
    setLocation(city, e.target.value);
    setShowLocationPicker(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Banner Grid Section */}
      <section className="gradient-hero relative text-white py-20 md:py-28">
        {/* Glow Spheres */}
        <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full bg-amber-500/5 blur-[100px]" />

        <div className="relative max-w-5xl mx-auto px-4 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-emerald-200 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Powered by Community Submissions
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] font-[var(--font-heading)] max-w-3xl mx-auto">
            Is your local store <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">
              charging you too much?
            </span>
          </h1>

          <p className="text-sm md:text-base text-slate-300 max-w-xl mx-auto font-medium leading-relaxed">
            MehngaiCheck is crowdsourced price transparency. Search for an item, enter what you paid, and check it against the local median.
          </p>

          {/* Unified Location & Search Dashboard Card */}
          <div className="max-w-xl mx-auto pt-6 space-y-4">
            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-5 shadow-2xl space-y-4">
              
              {/* Location display or picker */}
              {showLocationPicker ? (
                <div className="space-y-3 animate-fade-in text-left">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <span>📍 Step 1: Select location context</span>
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-slate-800">
                    <Select
                      id="hero-city-sel"
                      placeholder="Select City"
                      options={cities}
                      value={city}
                      onChange={handleCityChange}
                      className="py-3 px-4 rounded-2xl bg-white border border-slate-200"
                    />
                    <Select
                      id="hero-area-sel"
                      placeholder="Select Area"
                      options={getAreasForCity(city)}
                      value={area}
                      onChange={handleAreaChange}
                      disabled={!city}
                      className="py-3 px-4 rounded-2xl bg-white border border-slate-200"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between text-xs sm:text-sm bg-white/5 border border-white/10 p-3.5 rounded-2xl animate-fade-in">
                  <div className="flex items-center gap-2.5 text-left">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold">
                      📍
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Active Location</p>
                      <p className="font-bold text-white text-sm">{area}, {city}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowLocationPicker(true)}
                    className="text-emerald-300 hover:text-white underline font-bold text-xs uppercase tracking-wider"
                  >
                    Change
                  </button>
                </div>
              )}

              {/* Product search bar */}
              <div className="pt-2 border-t border-white/5 text-left space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                  <span>🔍 Step 2: Search item</span>
                </p>
                <ProductSearch className={(!city || !area) ? "opacity-45 pointer-events-none" : ""} />
                {(!city || !area) && (
                  <p className="text-[11px] text-amber-300 font-semibold text-center mt-2 animate-pulse-soft">
                    ⚠️ Enter your location above to search local prices
                  </p>
                )}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-14 space-y-2">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 font-[var(--font-heading)]">
              Quick Overview
            </h2>
            <p className="text-sm text-slate-500 max-w-sm mx-auto">Getting local pricing comparisons takes seconds.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center p-5 border border-slate-100 rounded-2xl hover:shadow-lg hover:border-slate-200/60 transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                  <step.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800 text-sm tracking-tight">{step.title}</h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Products List */}
      <section className="py-20 bg-slate-50/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4 text-center md:text-left">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 font-[var(--font-heading)] flex items-center justify-center md:justify-start gap-2">
                <Package className="w-6 h-6 text-emerald-600" /> Popular Essentials
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                {city && area ? (
                  <span>Showing catalog rates in <strong className="text-emerald-700">{area}, {city}</strong></span>
                ) : (
                  "Select location context to verify localized ranges."
                )}
              </p>
            </div>
          </div>

          {isLoading ? (
            <PageSpinner />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {productsData?.data?.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Share Price Banner */}
      <section className="bg-emerald-950 py-16 text-white text-center relative overflow-hidden">
        <div className="absolute top-[-100px] left-[-100px] w-80 h-80 rounded-full bg-emerald-500/10 blur-[100px]" />
        <div className="relative max-w-2xl mx-auto px-4 space-y-4">
          <h2 className="text-2xl font-bold font-[var(--font-heading)]">Purchased something recently?</h2>
          <p className="text-sm text-slate-300 max-w-sm mx-auto">
            Help other consumers by submitting what you paid. Real transparency depends on crowd submissions.
          </p>
          <div className="pt-4">
            <Link to="/submit-price">
              <Button size="lg" variant="white" className="hover:scale-105 transition-transform">
                Report a Price
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Demo Disclaimer */}
      <section className="bg-amber-50/50 border-t border-amber-200/50 py-4 text-center text-xs text-amber-800 font-medium">
        <div className="max-w-4xl mx-auto px-4 flex items-center justify-center gap-2">
          <Users className="w-4 h-4 shrink-0" />
          <span>Notice: This application is in demo status. Price calculations include mock dataset elements.</span>
        </div>
      </section>
    </div>
  );
}
