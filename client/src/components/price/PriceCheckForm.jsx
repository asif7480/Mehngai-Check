import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { priceCheckSchema } from '../../lib/validators';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function PriceCheckForm({ onSubmit, loading }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(priceCheckSchema),
  });

  const onFormSubmit = (data) => {
    onSubmit(data.price);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="flex gap-3 items-end">
      <div className="flex-1">
        <Input
          id="price-check-input"
          label="Enter your price (Rs.)"
          type="number"
          step="0.01"
          placeholder="e.g. 190"
          error={errors.price?.message}
          {...register('price', { valueAsNumber: true })}
        />
      </div>
      <Button type="submit" loading={loading} className="shrink-0">
        Check Price
      </Button>
    </form>
  );
}
