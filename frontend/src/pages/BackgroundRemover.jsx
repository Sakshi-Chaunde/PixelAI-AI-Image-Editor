import { useState } from 'react';
import { FiDownload, FiScissors, FiRefreshCw, FiCheckCircle } from 'react-icons/fi';
import DashboardLayout from '../layouts/DashboardLayout';
import ImageUpload from '../components/common/ImageUpload';
import ImageComparison from '../components/common/ImageComparison';
import { removeBackground } from '../services/imageService';

export default function BackgroundRemover() {
  const [uploadedProject, setUploadedProject] = useState(null);
  const [processedResult, setProcessedResult] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');

  const handleRemoveBackground = async () => {
    if (!uploadedProject?.projectId) return;
    setProcessing(true);
    setError('');
    try {
      const result = await removeBackground(uploadedProject.projectId);
      setProcessedResult(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  };

  const handleDownload = async () => {
    if (!processedResult?.processedImage) return;
    setDownloading(true);
    try {
      const response = await fetch(processedResult.processedImage);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'pixelai-background-removed.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      setError('Failed to download processed image.');
    } finally {
      setDownloading(false);
    }
  };

  const handleReset = () => {
    setUploadedProject(null);
    setProcessedResult(null);
    setError('');
  };

  return (
    <DashboardLayout title="AI Background Remover">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-5">
          {!processedResult ? (
            <ImageUpload
              onUploadSuccess={(data) => {
                setUploadedProject(data);
                setProcessedResult(null);
                setError('');
              }}
            />
          ) : (
            <ImageComparison
              originalSrc={processedResult.originalImage}
              processedSrc={processedResult.processedImage}
            />
          )}
        </div>

        <div className="lg:col-span-4">
          <div className="p-6 rounded-2xl bg-card-background border border-outline-variant space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-primary-purple/15 text-primary-purple flex items-center justify-center">
                <FiScissors className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-main-text">ClearBackdrop AI</h2>
                <p className="text-xs text-secondary-text">Transparent PNG output</p>
              </div>
            </div>

            <p className="text-xs text-secondary-text">
              Automatically detect subjects and remove backgrounds with clean transparent edges.
            </p>

            {error && (
              <div className="p-3 rounded-xl bg-error/15 border border-error/40 text-xs text-error">
                {error}
              </div>
            )}

            {processedResult && (
              <div className="p-3 rounded-xl bg-success/15 border border-success/40 text-xs text-success flex items-center gap-2">
                <FiCheckCircle className="w-4 h-4 shrink-0" />
                <span>Background removed! Drag the slider to compare.</span>
              </div>
            )}

            {!processedResult ? (
              <button
                type="button"
                disabled={!uploadedProject || processing}
                onClick={handleRemoveBackground}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue text-white text-sm font-semibold disabled:opacity-40 inline-flex items-center justify-center gap-2"
              >
                {processing ? 'Removing Background...' : 'Remove Background'}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  disabled={downloading}
                  onClick={handleDownload}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50"
                >
                  <FiDownload className="w-4 h-4" />
                  {downloading ? 'Downloading...' : 'Download Transparent PNG'}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full py-2.5 rounded-xl bg-surface-container-high border border-outline text-main-text text-sm font-medium inline-flex items-center justify-center gap-2 hover:border-primary-purple/50"
                >
                  <FiRefreshCw className="w-4 h-4" />
                  Process Another Image
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
