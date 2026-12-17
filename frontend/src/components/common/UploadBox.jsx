import { useRef, useState } from 'react';
import { FiUploadCloud, FiX, FiImage } from 'react-icons/fi';

export default function UploadBox({ preview, onFileSelect, onClear }) {
  const inputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');

  const handleFile = (file) => {
    setError('');
    if (!file) return;
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError('Unsupported format. Please upload JPG, PNG, or WEBP.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File size exceeds 10MB limit.');
      return;
    }
    const url = URL.createObjectURL(file);
    onFileSelect({ file, url, name: file.name, size: file.size, type: file.type });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  if (preview) {
    return (
      <div className="relative rounded-2xl bg-card-background border border-outline-variant p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-xs text-secondary-text">
            <FiImage className="w-4 h-4 text-primary-purple" />
            <span className="truncate max-w-[220px] font-medium text-main-text">{preview.name}</span>
            <span>({(preview.size / 1024).toFixed(1)} KB)</span>
          </div>
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-secondary-text hover:text-main-text bg-surface-container-high"
          >
            <FiX className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
        <div className="rounded-xl overflow-hidden bg-main-background border border-outline-variant flex items-center justify-center max-h-80">
          <img src={preview.url} alt="Uploaded preview" className="max-h-80 object-contain" />
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-all ${
          dragActive
            ? 'border-primary-purple bg-primary-purple/10'
            : 'border-outline bg-card-background hover:border-primary-purple/60 hover:bg-surface-container-high/40'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <div className="w-12 h-12 mx-auto rounded-xl bg-primary-purple/15 text-primary-purple flex items-center justify-center mb-4">
          <FiUploadCloud className="w-6 h-6" />
        </div>
        <p className="text-sm font-medium text-main-text">
          Drag & drop your image here, or <span className="text-primary-purple">browse</span>
        </p>
        <p className="text-xs text-secondary-text mt-1.5">Supports JPG, PNG, WEBP up to 10MB</p>
      </div>
      {error && <p className="mt-2 text-xs text-error">{error}</p>}
    </div>
  );
}
