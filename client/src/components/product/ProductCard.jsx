import { Link } from 'react-router-dom';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product._id}`}>
      <Card hover className="h-full">
        <Card.Body>
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-slate-800 truncate font-[var(--font-heading)]">
                {product.name}
              </h3>
              <p className="text-sm text-slate-500 mt-0.5">
                {product.quantity} {product.unit}
              </p>
              {product.brand && (
                <p className="text-xs text-slate-400 mt-1">{product.brand}</p>
              )}
            </div>
            {product.category && (
              <Badge color="emerald">
                {product.category.name || product.category}
              </Badge>
            )}
          </div>
        </Card.Body>
      </Card>
    </Link>
  );
}
