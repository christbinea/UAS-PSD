import { useEffect, useState } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import type { ImageItem } from '../types/quiz';
import { resolveAssetUrl } from '../utils/assetUrl';

interface DiagramLightboxProps {
  image: ImageItem | null;
  onClose: () => void;
}

export function DiagramLightbox({ image, onClose }: DiagramLightboxProps) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    setScale(1);
  }, [image]);

  useEffect(() => {
    if (!image) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Diagram zoom: ${image.alt}`}
      className="fixed inset-0 z-50 flex flex-col bg-black/80 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 rounded-t-[6px] border border-[var(--line)] bg-[var(--bg)] px-5 py-3"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="truncate text-sm font-medium text-[var(--ink)]">{image.alt}</p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setScale((s) => Math.max(0.75, +(s - 0.25).toFixed(2)))}
            aria-label="Zoom out diagram"
            className="btn-secondary inline-flex h-8 items-center justify-center px-2.5 text-xs font-medium"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="w-12 text-center font-mono text-xs text-[var(--muted)] tabular-nums">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setScale((s) => Math.min(2.5, +(s + 0.25).toFixed(2)))}
            aria-label="Zoom in diagram"
            className="btn-secondary inline-flex h-8 items-center justify-center px-2.5 text-xs font-medium"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setScale(1)}
            aria-label="Reset diagram zoom"
            className="btn-secondary inline-flex h-8 items-center justify-center px-2.5 text-xs font-medium"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close diagram preview"
            className="btn-primary ml-2 inline-flex h-8 items-center gap-1.5 px-3 text-xs font-medium whitespace-nowrap"
          >
            <X className="h-4 w-4" />
            Close
          </button>
        </div>
      </div>

      <div
        className="mx-auto flex-1 w-full max-w-6xl overflow-auto rounded-b-[6px] border-x border-b border-[var(--line)] bg-[var(--diagram-bg)] p-6 flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={resolveAssetUrl(image.src)}
          alt={image.alt}
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
            transition: 'transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1)',
          }}
          className="diagram-img max-h-[75vh] max-w-full object-contain select-none motion-reduce:transition-none"
        />
      </div>
    </div>
  );
}
