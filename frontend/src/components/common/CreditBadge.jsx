import { FiZap } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function CreditBadge({ credits = 20, compact = false }) {
  return (
    <Link
      to="/pricing"
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-high border border-outline hover:border-primary-purple/60 transition-colors text-xs font-medium text-main-text"
      title="View credit packages"
    >
      <FiZap className="w-3.5 h-3.5 text-primary-purple" />
      <span>{credits}</span>
      {!compact && <span className="text-secondary-text">Credits</span>}
    </Link>
  );
}
