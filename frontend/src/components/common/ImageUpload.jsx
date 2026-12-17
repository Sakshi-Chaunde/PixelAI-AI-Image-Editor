import { useEffect, useState } from 'react';
import { FiUploadCloud, FiCheckCircle, FiRefreshCw } from 'react-icons/fi';
import UploadBox from './UploadBox';
import { uploadImage } from '../../services/imageService';

export default function ImageUpload({ onUploadSuccess }) {
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadedData, setUploadedData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    return () => {
      if (preview?.url) {
        URL.revokeObjectURL(preview.url);
      }
    };
  }, [preview]);

  const handleClear = () => {
    if (preview?.url) URL.revokeObjectURL(preview.url);
    setPreview(null);
    setUploadedData(null);
    setProgress(0);
    setError('');
  };

  const handleUpload = async () => {
    if (!preview?.file) return;
    setUploading(true);
    setProgress(0);
    setError('');
    try {
      const result = await uploadImage(preview.file, null, setProgress);
      setUploadedData(result);
      if (onUploadSuccess) onUploadSuccess(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <UploadBox preview={preview} onFileSelect={setPreview} onClear={handleClear} />

      {preview && !uploadedData && (
        <div className="space-y-3">
          {uploading && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-secondary-text">
                <span>Uploading to Cloudinary...</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary-purple to-secondary-blue transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-xl bg-error/15 border border-error/40 text-xs text-error flex items-center justify-between gap-2">
              <span>{error}</span>
              <button
                type="button"
                onClick={handleUpload}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-error/20 hover:bg-error/30 font-medium shrink-0"
              >
                <FiRefreshCw className="w-3 h-3" /> Retry
              </button>
            </div>
          )}

          <button
            type="button"
            disabled={uploading}
            onClick={handleUpload}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50"
          >
            <FiUploadCloud className="w-4 h-4" />
            {uploading ? 'Uploading...' : 'Upload to Cloud'}
          </button>
        </div>
      )}

      {uploadedData && (
        <div className="p-3.5 rounded-xl bg-success/15 border border-success/40 text-xs text-success flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <FiCheckCircle className="w-4 h-4 shrink-0" />
            <span className="truncate">
              Uploaded: <strong>{uploadedData.projectName}</strong> ({uploadedData.imageFormat.toUpperCase()}, {(uploadedData.imageSize / 1024).toFixed(1)} KB)
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
