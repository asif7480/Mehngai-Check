import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center animate-fade-in">
        <div className="text-8xl font-extrabold text-slate-200 font-[var(--font-heading)]">404</div>
        <h1 className="text-2xl font-bold text-slate-800 mt-4">Page not found</h1>
        <p className="text-slate-500 mt-2 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="mt-6 inline-block">
          <Button>Go back home</Button>
        </Link>
      </div>
    </div>
  );
}
