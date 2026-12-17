import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiZap, FiArrowUpRight } from 'react-icons/fi';
import DashboardLayout from '../layouts/DashboardLayout';
import { getCreditHistory } from '../services/creditService';
import { useAuth } from '../context/AuthContext';

export default function CreditHistory() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [type, setType] = useState('all');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await getCreditHistory({ page, limit: 15, type });
        setHistory(res.history);
        setPagination(res.pagination);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [page, type]);

  return (
    <DashboardLayout title="Credit History">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="p-6 rounded-2xl bg-card-background border border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-primary-purple/15 text-primary-purple flex items-center justify-center">
              <FiZap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-secondary-text">Current Balance</p>
              <p className="text-2xl font-extrabold text-main-text">{user?.credits ?? 0} Credits</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={type}
              onChange={(e) => { setType(e.target.value); setPage(1); }}
              className="px-3.5 py-2 rounded-xl bg-surface-container-high border border-outline text-xs text-main-text"
            >
              <option value="all">All Transactions</option>
              <option value="credit">Credits Added</option>
              <option value="debit">Credits Deducted</option>
              <option value="refund">Refunds</option>
            </select>
            <Link
              to="/pricing"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue text-white text-xs font-semibold inline-flex items-center gap-1"
            >
              Buy Credits <FiArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {error && <div className="p-3.5 rounded-xl bg-error/15 border border-error/40 text-xs text-error">{error}</div>}

        {loading ? (
          <div className="p-10 rounded-2xl bg-card-background border border-outline-variant text-center text-xs text-secondary-text">
            Loading credit history...
          </div>
        ) : history.length === 0 ? (
          <div className="p-10 rounded-2xl bg-card-background border border-outline-variant text-center text-xs text-secondary-text">
            No credit transactions found.
          </div>
        ) : (
          <div className="rounded-2xl bg-card-background border border-outline-variant overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-container-high text-secondary-text uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3.5">Date</th>
                    <th className="px-5 py-3.5">Description</th>
                    <th className="px-5 py-3.5">Operation</th>
                    <th className="px-5 py-3.5 text-right">Amount</th>
                    <th className="px-5 py-3.5 text-right">Balance After</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {history.map((item) => (
                    <tr key={item._id} className="hover:bg-surface-container-high/40">
                      <td className="px-5 py-3.5 text-secondary-text whitespace-nowrap">
                        {new Date(item.createdAt).toLocaleString()}
                      </td>
                      <td className="px-5 py-3.5 text-main-text font-medium">{item.description}</td>
                      <td className="px-5 py-3.5">
                        <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-secondary-text capitalize">
                          {item.operationType || item.type}
                        </span>
                      </td>
                      <td
                        className={`px-5 py-3.5 text-right font-semibold ${
                          item.amount > 0 ? 'text-success' : 'text-error'
                        }`}
                      >
                        {item.amount > 0 ? `+${item.amount}` : item.amount}
                      </td>
                      <td className="px-5 py-3.5 text-right text-main-text font-medium">{item.balanceAfter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {pagination.pages > 1 && (
              <div className="p-4 border-t border-outline-variant flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="px-3 py-1.5 rounded-lg bg-surface-container-high text-xs disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-xs text-secondary-text">
                  Page {pagination.page} of {pagination.pages}
                </span>
                <button
                  type="button"
                  disabled={page >= pagination.pages}
                  onClick={() => setPage((p) => p + 1)}
                  className="px-3 py-1.5 rounded-lg bg-surface-container-high text-xs disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
