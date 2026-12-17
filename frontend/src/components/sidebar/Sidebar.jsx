import { NavLink, Link } from 'react-router-dom';
import {
  FiHome,
  FiSliders,
  FiScissors,
  FiMaximize2,
  FiMinimize2,
  FiDroplet,
  FiRepeat,
  FiFolder,
  FiCreditCard,
  FiSettings,
  FiLayers,
  FiX,
} from 'react-icons/fi';

const navGroups = [
  {
    label: 'Workspace',
    items: [
      { to: '/dashboard', icon: FiHome, label: 'Dashboard' },
      { to: '/editor', icon: FiSliders, label: 'AI Editor' },
      { to: '/projects', icon: FiFolder, label: 'My Projects' },
    ],
  },
  {
    label: 'AI & Image Tools',
    items: [
      { to: '/background-remover', icon: FiScissors, label: 'BG Remover' },
      { to: '/image-resizer', icon: FiMaximize2, label: 'Image Resizer' },
      { to: '/image-compressor', icon: FiMinimize2, label: 'Compressor' },
      { to: '/filters', icon: FiDroplet, label: 'Filters & Effects' },
      { to: '/converter', icon: FiRepeat, label: 'Format Converter' },
    ],
  },
  {
    label: 'Account',
    items: [
      { to: '/credit-history', icon: FiCreditCard, label: 'Credit History' },
      { to: '/pricing', icon: FiCreditCard, label: 'Pricing & Credits' },
      { to: '/settings', icon: FiSettings, label: 'Settings' },
    ],
  },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-sidebar-background border-r border-outline-variant flex flex-col transition-transform duration-200 ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-outline-variant">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-purple to-secondary-blue flex items-center justify-center text-white">
              <FiLayers className="w-4 h-4" />
            </div>
            <span className="text-lg font-bold text-main-text">
              Pixel<span className="text-primary-purple">AI</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-secondary-text hover:text-main-text"
            aria-label="Close sidebar"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-secondary-text/70">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-primary-purple/15 text-primary-purple border border-primary-purple/30'
                            : 'text-secondary-text hover:text-main-text hover:bg-surface-container-high'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-outline-variant">
          <div className="p-3 rounded-xl bg-surface-container border border-outline-variant">
            <p className="text-xs font-medium text-main-text">Demo Workspace</p>
            <p className="text-[11px] text-secondary-text mt-0.5">20 free credits available</p>
            <Link
              to="/pricing"
              className="mt-2.5 block w-full py-1.5 text-center text-xs font-medium rounded-lg bg-gradient-to-r from-primary-purple to-secondary-blue text-white hover:opacity-90 transition-opacity"
            >
              Upgrade Credits
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
