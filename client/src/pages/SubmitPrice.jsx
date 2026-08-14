import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { Send, FileText } from 'lucide-react';
import { priceSubmissionSchema } from '../lib/validators';
import { getProducts } from '../api/products.api';
import { getLocations } from '../api/locations.api';
import { submitPrice } from '../api/prices.api';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function SubmitPrice() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { data: productsRes } = useQuery({
    queryKey: ['products', { limit: 100 }],
    queryFn: () => getProducts({ limit: 100 }),
  });

  const { data: locationsRes } = useQuery({
    queryKey: ['locations', 'grouped'],
    queryFn: () => getLocations({ grouped: 'true' }),
  });

  const savedCity = localStorage.getItem('mc_city') || '';
  const savedArea = localStorage.getItem('mc_area') || '';

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(priceSubmissionSchema),
    defaultValues: { product: '', city: savedCity, area: savedArea, shopName: '' },
  });

  const watchCity = watch('city');
  const locations = locationsRes?.data || {};
  const products = productsRes?.data || [];

  const productOptions = products.map(p => ({
    value: p._id,
    label: `${p.name} (${p.quantity} ${p.unit})`,
  }));

  const cityOptions = Object.keys(locations).map(c => ({ value: c, label: c }));
  const areaOptions = watchCity && locations[watchCity]
    ? locations[watchCity].map(a => ({ value: a.area, label: a.area }))
    : [];

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await submitPrice(data);
      toast.success('Price submitted! Sent for review.');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit price.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 md:py-16 animate-fade-in space-y-6">
      <div className="text-center space-y-2 max-w-md mx-auto">
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-2 border border-emerald-100">
          <FileText className="w-5 h-5" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight font-[var(--font-heading)]">
          Submit Price Report
        </h1>
        <p className="text-sm text-slate-500">
          Contribute real transaction records to verify pricing metrics. Reviews are finalized within 24 hours.
        </p>
      </div>

      <Card className="rounded-3xl shadow-sm border border-slate-100">
        <Card.Body>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Select
              id="submit-product-sel"
              label="Selected Product"
              placeholder="Choose a product"
              options={productOptions}
              error={errors.product?.message}
              {...register('product')}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                id="submit-city-sel"
                label="City Location"
                placeholder="Choose City"
                options={cityOptions}
                error={errors.city?.message}
                {...register('city', {
                  onChange: () => setValue('area', ''),
                })}
              />
              <Select
                id="submit-area-sel"
                label="Neighbourhood"
                placeholder="Choose Area"
                options={areaOptions}
                error={errors.area?.message}
                disabled={!watchCity}
                {...register('area')}
              />
            </div>

            <Input
              id="submit-price-inp"
              label="Paid Price (PKR)"
              type="number"
              step="0.01"
              placeholder="e.g. 190"
              error={errors.price?.message}
              {...register('price', { valueAsNumber: true })}
            />

            <Input
              id="submit-shop-inp"
              label="Retailer / Shop Name (optional)"
              type="text"
              placeholder="e.g. ABC Grocery Mart"
              {...register('shopName')}
            />

            <div className="pt-4">
              <Button type="submit" loading={loading} className="w-full" size="lg">
                <Send className="w-4 h-4" /> Submit Report
              </Button>
            </div>

            <p className="text-center text-[11px] text-slate-400 leading-normal">
              By submitting, you confirm you are reporting actual transaction prices. Misleading details may lead to account deactivation.
            </p>
          </form>
        </Card.Body>
      </Card>
    </div>
  );
}
