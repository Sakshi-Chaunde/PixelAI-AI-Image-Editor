import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiX, FiLayers } from 'react-icons/fi';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-main-background/80 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-purple to-secondary-blue flex items-center justify-center text-white shadow-lg shadow-primary-purple/25">
            <FiLayers className="w-4 h-4" />
          </div>
          <span className="text-lg font-bold tracking-tight text-main-text">
            Pixel<span className="text-primary-purple">AI</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-secondary-text">
          <a href="/#features" className="hover:text-main-text transition-colors">Features</a>
          <a href="/#how-it-works" className="hover:text-main-text transition-colors">How it Works</a>
          <Link to="/pricing" className="hover:text-main-text transition-colors">Pricing</Link>
          <Link to="/dashboard" className="hover:text-main-text transition-colors">Dashboard</Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="px-4 py-2 text-sm font-medium text-secondary-text hover:text-main-text transition-colors"
          >
            Log in
          </Link>
          <Link
            to="/signup"
            className="px-4 py-2 text-sm font-medium rounded-lg bg-gradient-to-r from-primary-purple to-secondary-blue text-white hover:opacity-90 transition-opacity shadow-lg shadow-primary-purple/20"
          >
            Get Started Free
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-secondary-text hover:text-main-text hover:bg-surface-container-high"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-sidebar-background border-b border-outline-variant px-4 py-4 space-y-3">
          <a href="/#features" onClick={() => setMobileOpen(false)} className="block text-sm text-secondary-text hover:text-main-text">Features</a>
          <a href="/#how-it-works" onClick={() => setMobileOpen(false)} className="block text-sm text-secondary-text hover:text-main-text">How it Works</a>
          <Link to="/pricing" onClick={() => setMobileOpen(false)} className="block text-sm text-secondary-text hover:text-main-text">Pricing</Link>
          <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block text-sm text-secondary-text hover:text-main-text">Dashboard</Link>
          <div className="pt-3 border-t border-outline-variant flex flex-col gap-2">
            <Link to="/login" onClick={() => setMobileOpen(false)} className="w-full py-2 text-center text-sm font-medium text-main-text bg-surface-container-high rounded-lg">Log in</Link>
            <Link to="/signup" onClick={() => setMobileOpen(false)} className="w-full py-2 text-center text-sm font-medium text-white bg-gradient-to-r from-primary-purple to-secondary-blue rounded-lg">Get Started Free</Link>
          </div>
        </div>
      )}
    </header>
  );
}
