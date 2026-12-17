import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMenu, FiBell, FiLogOut } from 'react-icons/fi';
import Sidebar from '../components/sidebar/Sidebar';
import CreditBadge from '../components/common/CreditBadge';
import { useAuth } from '../context/AuthContext';

export default function DashboardLayout({ title = 'Dashboard', children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'PA';

  return (
    <div className="min-h-screen flex bg-main-background text-main-text">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-4 sm:px-6 border-b border-outline-variant bg-main-background/80 backdrop-blur-md flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-secondary-text hover:text-main-text hover:bg-surface-container-high"
              aria-label="Open sidebar"
            >
              <FiMenu className="w-5 h-5" />
            </button>
            <h1 className="text-base sm:text-lg font-semibold text-main-text truncate">{title}</h1>
          </div>

          <div className="flex items-center gap-3">
            <CreditBadge credits={user?.credits ?? 20} />
            <button
              type="button"
              className="p-2 rounded-lg text-secondary-text hover:text-main-text hover:bg-surface-container-high"
              aria-label="Notifications"
            >
              <FiBell className="w-4 h-4" />
            </button>
            <div
              className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-purple to-secondary-blue flex items-center justify-center text-xs font-bold text-white"
              title={user?.email || 'PixelAI User'}
            >
              {initials}
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="p-2 rounded-lg text-secondary-text hover:text-error hover:bg-surface-container-high transition-colors"
              aria-label="Logout"
              title="Logout"
            >
              <FiLogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
