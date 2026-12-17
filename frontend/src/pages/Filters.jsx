import { useState } from 'react';
import { FiRotateCcw, FiCheckCircle } from 'react-icons/fi';
import DashboardLayout from '../layouts/DashboardLayout';
import ImageUpload from '../components/common/ImageUpload';
import ImageComparison from '../components/common/ImageComparison';
import DownloadButton from '../components/common/DownloadButton';
import { applyFilter } from '../services/imageService';

export default function Filters() {
  const [uploadedProject, setUploadedProject] = useState(null);
  const [result, setResult] = useState(null);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [grayscale, setGrayscale] = useState(false);
  const [sepia, setSepia] = useState(false);
  const [sharpen, setSharpen] = useState(false);
  const [blur, setBlur] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleReset = () => {
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    setGrayscale(false);
    setSepia(false);
    setSharpen(false);
    setBlur(0);
  };

  const handleApply = async () => {
    if (!uploadedProject?.projectId) return;
    setProcessing(true);
    setError('');
    try {
      const data = await applyFilter(uploadedProject.projectId, {
        brightness,
        contrast,
        saturation,
        grayscale,
        sepia,
        sharpen,
        blur,
      });
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <DashboardLayout title="Filters & Effects">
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
            <ImageComparison originalSrc={result.originalImage} processedSrc={result.processedImage} processedLabel="Filtered" />
          )}
        </div>

        <div className="lg:col-span-4">
          <div className="p-6 rounded-2xl bg-card-background border border-outline-variant space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-main-text">Filters & Adjustments</h2>
              <button
                type="button"
                onClick={handleReset}
                className="text-xs text-secondary-text hover:text-main-text inline-flex items-center gap-1"
              >
                <FiRotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setGrayscale(!grayscale)}
                className={`py-2 rounded-xl text-xs font-medium border ${
                  grayscale ? 'bg-primary-purple/20 border-primary-purple text-primary-purple' : 'bg-surface-container-high border-outline text-secondary-text'
                }`}
              >
                Grayscale
              </button>
              <button
                type="button"
                onClick={() => setSepia(!sepia)}
                className={`py-2 rounded-xl text-xs font-medium border ${
                  sepia ? 'bg-primary-purple/20 border-primary-purple text-primary-purple' : 'bg-surface-container-high border-outline text-secondary-text'
                }`}
              >
                Sepia
              </button>
              <button
                type="button"
                onClick={() => setSharpen(!sharpen)}
                className={`py-2 rounded-xl text-xs font-medium border ${
                  sharpen ? 'bg-primary-purple/20 border-primary-purple text-primary-purple' : 'bg-surface-container-high border-outline text-secondary-text'
                }`}
              >
                Sharpen
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-secondary-text">Brightness</span>
                  <span>{brightness}%</span>
                </div>
                <input type="range" min="20" max="200" value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="w-full accent-primary-purple" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-secondary-text">Contrast</span>
                  <span>{contrast}%</span>
                </div>
                <input type="range" min="20" max="200" value={contrast} onChange={(e) => setContrast(Number(e.target.value))} className="w-full accent-primary-purple" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-secondary-text">Saturation</span>
                  <span>{saturation}%</span>
                </div>
                <input type="range" min="0" max="200" value={saturation} onChange={(e) => setSaturation(Number(e.target.value))} className="w-full accent-primary-purple" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-secondary-text">Blur</span>
                  <span>{blur}px</span>
                </div>
                <input type="range" min="0" max="20" value={blur} onChange={(e) => setBlur(Number(e.target.value))} className="w-full accent-primary-purple" />
              </div>
            </div>

            {error && <div className="p-3 rounded-xl bg-error/15 border border-error/40 text-xs text-error">{error}</div>}
            {result && (
              <div className="p-3 rounded-xl bg-success/15 border border-success/40 text-xs text-success flex items-center gap-2">
                <FiCheckCircle className="w-4 h-4 shrink-0" />
                <span>Filters applied!</span>
              </div>
            )}

            <button
              type="button"
              disabled={!uploadedProject || processing}
              onClick={handleApply}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue text-white text-sm font-semibold disabled:opacity-40"
            >
              {processing ? 'Applying Filters...' : 'Apply Filters'}
            </button>
            <DownloadButton url={result?.processedImage} filename={`pixelai-filtered.${result?.imageFormat || 'png'}`} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
