import { useState } from 'react';
import { FiDownload } from 'react-icons/fi';

export default function DownloadButton({ url, filename = 'pixelai-output.png', label = 'Download Result', className = '' }) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (!url) return;
    setDownloading(true);
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(blobUrl);
    } catch {
      window.open(url, '_blank', 'noreferrer');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <button
      type="button"
      disabled={!url || downloading}
      onClick={handleDownload}
      className={`w-full py-2.5 rounded-xl bg-surface-container-high border border-outline text-main-text text-sm font-medium inline-flex items-center justify-center gap-2 hover:border-primary-purple/60 disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
    >
      <FiDownload className="w-4 h-4" />
      {downloading ? 'Downloading...' : label}
    </button>
  );
}
