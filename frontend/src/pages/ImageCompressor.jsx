import { useState } from 'react';
import { FiCheckCircle } from 'react-icons/fi';
import DashboardLayout from '../layouts/DashboardLayout';
import ImageUpload from '../components/common/ImageUpload';
import ImageComparison from '../components/common/ImageComparison';
import DownloadButton from '../components/common/DownloadButton';
import { compressImage } from '../services/imageService';

export default function ImageCompressor() {
  const [uploadedProject, setUploadedProject] = useState(null);
  const [result, setResult] = useState(null);
  const [quality, setQuality] = useState(75);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleCompress = async () => {
    if (!uploadedProject?.projectId) return;
    setProcessing(true);
    setError('');
    try {
      const data = await compressImage(uploadedProject.projectId, { quality });
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  };

  const savingsPct =
    result && result.originalSize > 0
      ? Math.round(((result.originalSize - result.processedSize) / result.originalSize) * 100)
      : 0;

  return (
    <DashboardLayout title="Image Compressor">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-5">
          {!result ? (
            <ImageUpload
              onUploadSuccess={(data) => {
                setUploadedProject(data);
                setResult(null);
                setError('');
              }}
            />
          ) : (
            <ImageComparison originalSrc={result.originalImage} processedSrc={result.processedImage} processedLabel="Compressed" />
          )}
        </div>

        <div className="lg:col-span-4">
          <div className="p-6 rounded-2xl bg-card-background border border-outline-variant space-y-5">
            <h2 className="text-base font-semibold text-main-text">Compression Settings</h2>

            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-secondary-text">Quality</span>
                <span className="font-semibold text-primary-purple">{quality}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-primary-purple"
              />
              <div className="flex gap-2 mt-3">
                {[
                  { label: 'High (90)', val: 90 },
                  { label: 'Balanced (75)', val: 75 },
                  { label: 'Small (55)', val: 55 },
                ].map((p) => (
                  <button
                    key={p.val}
                    type="button"
                    onClick={() => setQuality(p.val)}
                    className="flex-1 py-1.5 rounded-lg bg-surface-container-high text-[11px] text-secondary-text hover:text-main-text"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {result && (
              <div className="p-3 rounded-xl bg-surface-container-high text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-secondary-text">Original Size:</span>
                  <span className="text-main-text">{(result.originalSize / 1024).toFixed(1)} KB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-text">Compressed Size:</span>
                  <span className="text-success font-medium">{(result.processedSize / 1024).toFixed(1)} KB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-text">Reduction:</span>
                  <span className="text-primary-purple font-semibold">{savingsPct > 0 ? `${savingsPct}% smaller` : 'No reduction'}</span>
                </div>
              </div>
            )}

            {error && <div className="p-3 rounded-xl bg-error/15 border border-error/40 text-xs text-error">{error}</div>}
            {result && (
              <div className="p-3 rounded-xl bg-success/15 border border-success/40 text-xs text-success flex items-center gap-2">
                <FiCheckCircle className="w-4 h-4 shrink-0" />
                <span>Compression complete!</span>
              </div>
            )}

            <button
              type="button"
              disabled={!uploadedProject || processing}
              onClick={handleCompress}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue text-white text-sm font-semibold disabled:opacity-40"
            >
              {processing ? 'Compressing...' : 'Compress Image'}
            </button>
            <DownloadButton url={result?.processedImage} filename={`pixelai-compressed.${result?.imageFormat || 'jpg'}`} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
