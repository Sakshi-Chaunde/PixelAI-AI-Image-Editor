import { useState } from 'react';
import { FiLock, FiUnlock, FiCheckCircle } from 'react-icons/fi';
import DashboardLayout from '../layouts/DashboardLayout';
import ImageUpload from '../components/common/ImageUpload';
import ImageComparison from '../components/common/ImageComparison';
import DownloadButton from '../components/common/DownloadButton';
import { resizeImage } from '../services/imageService';

const presets = [
  { label: '256×256', w: 256, h: 256 },
  { label: '512×512', w: 512, h: 512 },
  { label: '1024×1024', w: 1024, h: 1024 },
  { label: '1920×1080', w: 1920, h: 1080 },
  { label: '1080×1080', w: 1080, h: 1080 },
  { label: '1080×1920', w: 1080, h: 1920 },
];

export default function ImageResizer() {
  const [uploadedProject, setUploadedProject] = useState(null);
  const [result, setResult] = useState(null);
  const [width, setWidth] = useState(1080);
  const [height, setHeight] = useState(1080);
  const [locked, setLocked] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleResize = async () => {
    if (!uploadedProject?.projectId) return;
    setProcessing(true);
    setError('');
    try {
      const data = await resizeImage(uploadedProject.projectId, { width, height, maintainAspect: locked });
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <DashboardLayout title="Image Resizer">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-5">
          {!result ? (
            <ImageUpload
              onUploadSuccess={(data) => {
                setUploadedProject(data);
                if (data.metadata?.width && data.metadata?.height) {
                  setWidth(data.metadata.width);
                  setHeight(data.metadata.height);
                }
                setResult(null);
                setError('');
              }}
            />
          ) : (
            <ImageComparison originalSrc={result.originalImage} processedSrc={result.processedImage} processedLabel="Resized" />
          )}
        </div>

        <div className="lg:col-span-4">
          <div className="p-6 rounded-2xl bg-card-background border border-outline-variant space-y-4">
            <h2 className="text-base font-semibold text-main-text">Dimensions</h2>

            {uploadedProject?.metadata && (
              <p className="text-xs text-secondary-text">
                Original: {uploadedProject.metadata.width} × {uploadedProject.metadata.height}px
              </p>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-secondary-text mb-1">Width (px)</label>
                <input
                  type="number"
                  min="1"
                  max="4096"
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-outline text-sm text-main-text"
                />
              </div>
              <div>
                <label className="block text-xs text-secondary-text mb-1">Height (px)</label>
                <input
                  type="number"
                  min="1"
                  max="4096"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-outline text-sm text-main-text"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLocked(!locked)}
              className="inline-flex items-center gap-2 text-xs text-secondary-text hover:text-main-text"
            >
              {locked ? <FiLock className="w-3.5 h-3.5 text-primary-purple" /> : <FiUnlock className="w-3.5 h-3.5" />}
              {locked ? 'Maintain Aspect Ratio' : 'Stretch to Fit'}
            </button>

            <div className="flex flex-wrap gap-2 pt-1">
              {presets.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setWidth(p.w);
                    setHeight(p.h);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-surface-container-high text-xs text-secondary-text hover:text-main-text"
                >
                  {p.label}
                </button>
              ))}
            </div>

            {error && <div className="p-3 rounded-xl bg-error/15 border border-error/40 text-xs text-error">{error}</div>}
            {result && (
              <div className="p-3 rounded-xl bg-success/15 border border-success/40 text-xs text-success flex items-center gap-2">
                <FiCheckCircle className="w-4 h-4 shrink-0" />
                <span>Resized to {result.metadata?.outputWidth} × {result.metadata?.outputHeight}px</span>
              </div>
            )}

            <button
              type="button"
              disabled={!uploadedProject || processing}
              onClick={handleResize}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue text-white text-sm font-semibold disabled:opacity-40"
            >
              {processing ? 'Resizing...' : 'Resize Image'}
            </button>
            <DownloadButton url={result?.processedImage} filename={`pixelai-resized.${result?.imageFormat || 'png'}`} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
