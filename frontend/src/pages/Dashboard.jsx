import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiScissors,
  FiMaximize2,
  FiMinimize2,
  FiDroplet,
  FiRepeat,
  FiZap,
  FiFolder,
  FiArrowUpRight,
} from 'react-icons/fi';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { getDashboardStats } from '../services/userService';
import { getRecentProjects } from '../services/projectService';

const quickTools = [
  { to: '/background-remover', icon: FiScissors, name: 'Background Remover', cost: '5 Credits', desc: 'AI-powered transparent PNG' },
  { to: '/image-resizer', icon: FiMaximize2, name: 'Image Resizer', cost: '1 Credit', desc: 'Custom width & height' },
  { to: '/image-compressor', icon: FiMinimize2, name: 'Image Compressor', cost: '1 Credit', desc: 'Reduce file size' },
  { to: '/filters', icon: FiDroplet, name: 'Filters & Effects', cost: '1 Credit', desc: 'Studio color presets' },
  { to: '/converter', icon: FiRepeat, name: 'Format Converter', cost: '1 Credit', desc: 'PNG, JPG, WEBP, AVIF' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalProjects: 0, availableCredits: user?.credits ?? 0 });
  const [recentProjects, setRecentProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [statsData, projectsData] = await Promise.all([
          getDashboardStats(),
          getRecentProjects(),
        ]);
        setStats(statsData);
        setRecentProjects(projectsData);
      } catch {
        // Handled by empty/fallback state
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  return (
    <DashboardLayout title="Dashboard">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Welcome & Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2 p-6 rounded-2xl bg-gradient-to-br from-primary-purple/20 via-card-background to-secondary-blue/15 border border-primary-purple/30 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold text-main-text">
                Welcome back, {user?.name || 'Creator'}
              </h2>
              <p className="mt-1.5 text-sm text-secondary-text">
                You have <span className="text-main-text font-medium">{stats.totalProjects}</span> saved projects. Start a new edit in the AI Studio.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/editor"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Open AI Editor
              </Link>
              <Link
                to="/projects"
                className="px-5 py-2.5 rounded-xl bg-surface-container-high border border-outline text-main-text text-sm font-medium hover:border-primary-purple/50"
              >
                View Projects
              </Link>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-card-background border border-outline-variant flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-secondary-text uppercase tracking-wider">Credit Balance</span>
              <FiZap className="w-5 h-5 text-primary-purple" />
            </div>
            <div className="my-4">
              <span className="text-4xl font-extrabold text-main-text">{user?.credits ?? stats.availableCredits}</span>
              <span className="ml-2 text-sm text-secondary-text">Credits</span>
            </div>
            <Link
              to="/pricing"
              className="text-xs font-semibold text-primary-purple hover:underline inline-flex items-center gap-1"
            >
              Buy more credits <FiArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Quick Tools */}
        <div>
          <h3 className="text-base font-semibold text-main-text mb-4">AI & Image Tools</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {quickTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.to}
                  to={tool.to}
                  className="p-4 rounded-2xl bg-card-background border border-outline-variant hover:border-primary-purple/60 transition-all group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-xl bg-primary-purple/15 text-primary-purple flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-medium text-secondary-text">{tool.cost}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-main-text">{tool.name}</h4>
                  <p className="text-xs text-secondary-text mt-1">{tool.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Projects */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-main-text">Recent Projects</h3>
            <Link to="/projects" className="text-xs font-medium text-primary-purple hover:underline">
              View all
            </Link>
          </div>

          {loading ? (
            <div className="p-8 rounded-2xl bg-card-background border border-outline-variant text-center text-xs text-secondary-text">
              Loading recent projects...
            </div>
          ) : recentProjects.length === 0 ? (
            <div className="p-10 rounded-2xl bg-card-background border border-outline-variant text-center">
              <FiFolder className="w-10 h-10 text-secondary-text mx-auto mb-3" />
              <p className="text-sm font-medium text-main-text">No projects yet</p>
              <p className="text-xs text-secondary-text mt-1">Upload and edit your first image to see it here.</p>
              <Link
                to="/editor"
                className="mt-4 inline-block px-5 py-2 rounded-xl bg-primary-purple text-white text-xs font-semibold hover:opacity-90"
              >
                Start Editing
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recentProjects.map((p) => (
                <div key={p._id} className="p-4 rounded-2xl bg-card-background border border-outline-variant flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center text-primary-purple shrink-0">
                    <FiFolder className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-main-text truncate">{p.projectName}</p>
                    <p className="text-xs text-secondary-text mt-0.5">
                      {p.operationType} • {new Date(p.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
