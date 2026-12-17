import { useState } from 'react';

export default function ImageComparison({
  originalSrc,
  processedSrc,
  originalLabel = 'Original',
  processedLabel = 'Background Removed',
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-outline-variant select-none bg-[#141421]">
      <div
        className="relative w-full h-72 sm:h-96 flex items-center justify-center"
        style={{
          backgroundImage:
            'linear-gradient(45deg, #1c1c2e 25%, transparent 25%), linear-gradient(-45deg, #1c1c2e 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #1c1c2e 75%), linear-gradient(-45deg, transparent 75%, #1c1c2e 75%)',
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
        }}
      >
        <img src={processedSrc} alt={processedLabel} className="w-full h-full object-contain" />
        <div
          className="absolute inset-0 overflow-hidden bg-main-background"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img src={originalSrc} alt={originalLabel} className="w-full h-full object-contain" />
        </div>

        <div
          className="absolute top-0 bottom-0 w-0.5 bg-primary-purple shadow-lg pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-primary-purple text-white flex items-center justify-center text-xs font-bold shadow-md">
            ↔
          </div>
        </div>

        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-black/70 text-[11px] font-medium text-white">
          {originalLabel}
        </span>
        <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded bg-primary-purple/90 text-[11px] font-medium text-white">
          {processedLabel}
        </span>
      </div>

      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Compare original and background removed image"
        className="w-full accent-primary-purple cursor-ew-resize bg-surface-container-high h-2"
      />
    </div>
  );
}
