import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiFolder, FiTrash2, FiEye, FiX } from 'react-icons/fi';
import DashboardLayout from '../layouts/DashboardLayout';
import ImageComparison from '../components/common/ImageComparison';
import DownloadButton from '../components/common/DownloadButton';
import { getMyUploads, deleteUploadedImage } from '../services/imageService';

const operationLabels = {
  upload: 'Uploaded',
  'remove-background': 'Background Removed',
  'remove-bg': 'Background Removed',
  resize: 'Resized',
  compress: 'Compressed',
  filter: 'Filter Applied',
  convert: 'Format Converted',
};

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState('');
  const [operationType, setOperationType] = useState('all');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const fetchProjects = async (targetPage = page) => {
    setLoading(true);
    setError('');
    try {
      const res = await getMyUploads({ page: targetPage, limit: 12, search, operationType, status, sort });
      setProjects(res.projects);
      setPagination(res.pagination);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects(page);
  }, [page, operationType, status, sort]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchProjects(1);
  };

  const handleDelete = async (projectId) => {
    try {
      await deleteUploadedImage(projectId);
      setProjects((prev) => prev.filter((p) => p._id !== projectId));
      if (selectedProject?._id === projectId) setSelectedProject(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <DashboardLayout title="My Projects">
      <div className="max-w-7xl mx-auto space-y-6">
        <form onSubmit={handleSearchSubmit} className="flex flex-wrap gap-3 items-center justify-between">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <FiSearch className="w-4 h-4 text-secondary-text absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card-background border border-outline-variant text-sm text-main-text focus:outline-none focus:border-primary-purple"
            />
          </div>

          <div className="flex flex-wrap gap-2.5">
            <select
              value={operationType}
              onChange={(e) => { setOperationType(e.target.value); setPage(1); }}
              className="px-3.5 py-2.5 rounded-xl bg-card-background border border-outline-variant text-xs text-main-text"
            >
              <option value="all">All Operations</option>
              <option value="upload">Uploaded</option>
              <option value="remove-background">Background Removed</option>
              <option value="resize">Resized</option>
              <option value="compress">Compressed</option>
              <option value="filter">Filter Applied</option>
              <option value="convert">Format Converted</option>
            </select>

            <select
              value={status}
              onChange={(e) => { setStatus(e.target.value); setPage(1); }}
              className="px-3.5 py-2.5 rounded-xl bg-card-background border border-outline-variant text-xs text-main-text"
            >
              <option value="all">All Status</option>
              <option value="uploaded">Uploaded</option>
              <option value="completed">Completed</option>
              <option value="failed">Failed</option>
            </select>

            <select
              value={sort}
              onChange={(e) => { setSort(e.target.value); setPage(1); }}
              className="px-3.5 py-2.5 rounded-xl bg-card-background border border-outline-variant text-xs text-main-text"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>

            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-surface-container-high border border-outline text-xs font-medium text-main-text hover:border-primary-purple/50"
            >
              Search
            </button>
          </div>
        </form>

        {error && <div className="p-3.5 rounded-xl bg-error/15 border border-error/40 text-xs text-error">{error}</div>}

        {loading ? (
          <div className="p-12 rounded-2xl bg-card-background border border-outline-variant text-center text-xs text-secondary-text">
            Loading projects...
          </div>
        ) : projects.length === 0 ? (
          <div className="p-12 rounded-2xl bg-card-background border border-outline-variant text-center">
            <FiFolder className="w-10 h-10 text-secondary-text mx-auto mb-3" />
            <p className="text-sm font-medium text-main-text">No projects found</p>
            <p className="text-xs text-secondary-text mt-1">Upload an image in the AI Editor to create your first project.</p>
            <Link to="/editor" className="mt-4 inline-block px-5 py-2 rounded-xl bg-primary-purple text-white text-xs font-semibold hover:opacity-90">
              Go to AI Editor
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.map((p) => {
                const imgUrl = p.processedImage?.url || p.originalImage?.url;
                return (
                  <div key={p._id} className="rounded-2xl bg-card-background border border-outline-variant overflow-hidden flex flex-col">
                    <div className="h-44 bg-main-background flex items-center justify-center overflow-hidden">
                      {imgUrl ? (
                        <img src={imgUrl} alt={p.projectName} className="w-full h-full object-cover" />
                      ) : (
                        <FiFolder className="w-8 h-8 text-secondary-text" />
                      )}
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-semibold text-main-text truncate">{p.projectName}</h3>
                          <span className="px-2 py-0.5 rounded-full bg-primary-purple/20 text-primary-purple text-[10px] font-semibold shrink-0">
                            {operationLabels[p.operationType] || p.operationType}
                          </span>
                        </div>
                        <p className="text-xs text-secondary-text mt-0.5">
                          {p.imageFormat?.toUpperCase()} • {(p.imageSize / 1024).toFixed(1)} KB • {p.status}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 pt-2 border-t border-outline-variant">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(p)}
                          className="flex-1 py-2 rounded-lg bg-surface-container-high text-xs text-main-text hover:text-primary-purple inline-flex items-center justify-center gap-1.5"
                        >
                          <FiEye className="w-3.5 h-3.5" /> Details
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p._id)}
                          className="p-2 rounded-lg bg-surface-container-high text-secondary-text hover:text-error"
                          aria-label="Delete project"
                        >
                          <FiTrash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {pagination.pages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="px-3.5 py-1.5 rounded-lg bg-card-background border border-outline-variant text-xs disabled:opacity-40"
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
                  className="px-3.5 py-1.5 rounded-lg bg-card-background border border-outline-variant text-xs disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-3xl rounded-2xl bg-card-background border border-outline-variant p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-main-text">{selectedProject.projectName}</h2>
                <p className="text-xs text-secondary-text">
                  {operationLabels[selectedProject.operationType] || selectedProject.operationType} • {new Date(selectedProject.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-lg bg-surface-container-high text-secondary-text hover:text-main-text"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            {selectedProject.processedImage?.url ? (
              <ImageComparison
                originalSrc={selectedProject.originalImage?.url}
                processedSrc={selectedProject.processedImage.url}
                processedLabel={operationLabels[selectedProject.operationType] || 'Processed'}
              />
            ) : (
              <img
                src={selectedProject.originalImage?.url}
                alt={selectedProject.projectName}
                className="w-full max-h-80 object-contain rounded-xl bg-main-background"
              />
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-surface-container-high">
                <span className="text-secondary-text block">Format</span>
                <span className="text-main-text font-semibold uppercase">{selectedProject.imageFormat}</span>
              </div>
              <div className="p-3 rounded-xl bg-surface-container-high">
                <span className="text-secondary-text block">Original Size</span>
                <span className="text-main-text font-semibold">{(selectedProject.imageSize / 1024).toFixed(1)} KB</span>
              </div>
              <div className="p-3 rounded-xl bg-surface-container-high">
                <span className="text-secondary-text block">Status</span>
                <span className="text-main-text font-semibold capitalize">{selectedProject.status}</span>
              </div>
              <div className="p-3 rounded-xl bg-surface-container-high">
                <span className="text-secondary-text block">Dimensions</span>
                <span className="text-main-text font-semibold">
                  {selectedProject.metadata?.outputWidth || selectedProject.metadata?.width || '-'} ×{' '}
                  {selectedProject.metadata?.outputHeight || selectedProject.metadata?.height || '-'}
                </span>
              </div>
            </div>

            <DownloadButton
              url={selectedProject.processedImage?.url || selectedProject.originalImage?.url}
              filename={`${selectedProject.projectName}.${selectedProject.imageFormat || 'png'}`}
              label="Download Image"
            />
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
