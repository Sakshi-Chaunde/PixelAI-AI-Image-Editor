import { useState } from 'react';
import { FiCheckCircle } from 'react-icons/fi';
import DashboardLayout from '../layouts/DashboardLayout';
import ImageUpload from '../components/common/ImageUpload';
import ImageComparison from '../components/common/ImageComparison';
import DownloadButton from '../components/common/DownloadButton';
import { convertFormat } from '../services/imageService';

const formats = ['png', 'jpeg', 'webp'];

export default function Converter() {
  const [uploadedProject, setUploadedProject] = useState(null);
  const [result, setResult] = useState(null);
  const [targetFormat, setTargetFormat] = useState('webp');
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleConvert = async () => {
    if (!uploadedProject?.projectId) return;
    setProcessing(true);
    setError('');
    try {
      const data = await convertFormat(uploadedProject.projectId, { targetFormat, backgroundColor });
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <DashboardLayout title="Format Converter">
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
            <ImageComparison originalSrc={result.originalImage} processedSrc={result.processedImage} processedLabel={targetFormat.toUpperCase()} />
          )}
        </div>

        <div className="lg:col-span-4">
          <div className="p-6 rounded-2xl bg-card-background border border-outline-variant space-y-5">
            <h2 className="text-base font-semibold text-main-text">Output Format</h2>

            {uploadedProject && (
              <p className="text-xs text-secondary-text">
                Source Format: <span className="text-main-text font-semibold uppercase">{uploadedProject.imageFormat}</span>
              </p>
            )}

            <div className="grid grid-cols-3 gap-2.5">
              {formats.map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setTargetFormat(fmt)}
                  className={`py-2.5 rounded-xl text-xs font-semibold uppercase border transition-colors ${
                    targetFormat === fmt
                      ? 'bg-primary-purple/20 border-primary-purple text-primary-purple'
                      : 'bg-surface-container-high border-outline text-secondary-text hover:text-main-text'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>

            {targetFormat === 'jpeg' && (
              <div>
                <label className="block text-xs text-secondary-text mb-1.5">
                  Transparency Fill Color (for JPEG)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="w-9 h-9 rounded cursor-pointer bg-transparent border-0"
                  />
                  <span className="text-xs text-main-text uppercase">{backgroundColor}</span>
                </div>
              </div>
            )}

            {error && <div className="p-3 rounded-xl bg-error/15 border border-error/40 text-xs text-error">{error}</div>}
            {result && (
              <div className="p-3 rounded-xl bg-success/15 border border-success/40 text-xs text-success flex items-center gap-2">
                <FiCheckCircle className="w-4 h-4 shrink-0" />
                <span>Converted to {targetFormat.toUpperCase()} ({(result.processedSize / 1024).toFixed(1)} KB)</span>
              </div>
            )}

            <button
              type="button"
              disabled={!uploadedProject || processing}
              onClick={handleConvert}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue text-white text-sm font-semibold disabled:opacity-40"
            >
              {processing ? 'Converting...' : `Convert to ${targetFormat.toUpperCase()}`}
            </button>
            <DownloadButton url={result?.processedImage} filename={`pixelai-converted.${targetFormat}`} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
