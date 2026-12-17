import { useState } from 'react';

export default function BeforeAfterSlider({ beforeSrc, afterSrc, beforeLabel = 'Original', afterLabel = 'Processed' }) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden bg-main-background border border-outline-variant select-none">
      <div className="relative w-full h-72 sm:h-96 flex items-center justify-center">
        <img src={afterSrc} alt={afterLabel} className="w-full h-full object-contain" />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img src={beforeSrc} alt={beforeLabel} className="w-full h-full object-contain" />
        </div>

        <div
          className="absolute top-0 bottom-0 w-0.5 bg-primary-purple shadow-lg"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-primary-purple text-white flex items-center justify-center text-xs font-bold shadow-md">
            ↔
          </div>
        </div>

        <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/60 text-[11px] font-medium text-white">
          {beforeLabel}
        </span>
        <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-primary-purple/80 text-[11px] font-medium text-white">
          {afterLabel}
        </span>
      </div>

      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Before and after comparison slider"
        className="w-full accent-primary-purple cursor-ew-resize bg-surface-container-high h-2"
      />
    </div>
  );
}
