import { Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';

export default function NotFound() {
  return (
    <MainLayout>
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-6xl font-extrabold text-primary-purple">404</h1>
        <p className="mt-3 text-lg font-semibold text-main-text">Page not found</p>
        <p className="mt-1 text-sm text-secondary-text">The page you are looking for does not exist.</p>
        <Link
          to="/"
          className="mt-6 px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue text-white text-sm font-semibold"
        >
          Back to Home
        </Link>
      </div>
    </MainLayout>
  );
}
