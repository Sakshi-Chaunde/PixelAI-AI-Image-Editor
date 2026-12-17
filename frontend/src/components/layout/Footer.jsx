import { Link } from 'react-router-dom';
import { FiLayers } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-sidebar-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-purple to-secondary-blue flex items-center justify-center text-white">
                <FiLayers className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-main-text">
                Pixel<span className="text-primary-purple">AI</span>
              </span>
            </Link>
            <p className="text-sm text-secondary-text max-w-sm">
              Studio-grade AI image editing in your browser. Remove backgrounds, resize, compress, filter, and convert images in seconds.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-main-text mb-3">Tools</h4>
            <ul className="space-y-2 text-sm text-secondary-text">
              <li><Link to="/background-remover" className="hover:text-main-text transition-colors">Background Remover</Link></li>
              <li><Link to="/image-resizer" className="hover:text-main-text transition-colors">Image Resizer</Link></li>
              <li><Link to="/image-compressor" className="hover:text-main-text transition-colors">Image Compressor</Link></li>
              <li><Link to="/filters" className="hover:text-main-text transition-colors">Filters & Effects</Link></li>
              <li><Link to="/converter" className="hover:text-main-text transition-colors">Format Converter</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-main-text mb-3">Platform</h4>
            <ul className="space-y-2 text-sm text-secondary-text">
              <li><Link to="/dashboard" className="hover:text-main-text transition-colors">Dashboard</Link></li>
              <li><Link to="/pricing" className="hover:text-main-text transition-colors">Pricing</Link></li>
              <li><Link to="/login" className="hover:text-main-text transition-colors">Log in</Link></li>
              <li><Link to="/signup" className="hover:text-main-text transition-colors">Sign up</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondary-text">
          <p>© {new Date().getFullYear()} PixelAI. All rights reserved.</p>
          <p>Dark-first AI Image Editing SaaS</p>
        </div>
      </div>
    </footer>
  );
}
