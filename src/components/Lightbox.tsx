import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Upload, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { PortfolioWork } from '../data/portfolio';
import { MagneticButton } from './Magnetic';

interface LightboxProps {
  work: PortfolioWork | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onAttachImage?: (workId: string) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  work,
  onClose,
  onPrev,
  onNext,
  onAttachImage,
}) => {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [work?.id]);

  useEffect(() => {
    if (!work) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [work, onClose, onPrev, onNext]);

  if (!work) return null;

  const hasImage = Boolean(work.imageUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={work.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-white/75 backdrop-blur-2xl transition-opacity duration-200"
    >
      {/* Subtle backlight behind modal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[68vw] max-w-3xl h-[60vh] rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(122,16,30,0.22) 0%, rgba(163,29,46,0.08) 52%, transparent 75%)',
          filter: 'blur(60px)',
        }}
      />

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-5xl max-h-[90vh] glass-surface rounded-3xl overflow-hidden flex flex-col lg:flex-row"
      >
        {/* Top-right floating controls */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
          {hasImage && (
            <MagneticButton
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              className="!px-3 !py-2"
            >
              {zoomed ? (
                <ZoomOut className="w-4 h-4" />
              ) : (
                <ZoomIn className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">{zoomed ? 'Fit' : 'Zoom'}</span>
            </MagneticButton>
          )}
          <MagneticButton
            type="button"
            variant="primary"
            size="sm"
            onClick={onClose}
            aria-label="Close lightbox"
            className="!p-2.5"
          >
            <X className="w-4 h-4" />
          </MagneticButton>
        </div>

        {/* Image viewport with click-to-zoom */}
        <div className="relative flex-1 min-h-[42vh] lg:min-h-[68vh] bg-[#FAFAFB] overflow-hidden flex items-center justify-center p-4 md:p-8">
          {hasImage ? (
            <div
              onClick={() => setZoomed((z) => !z)}
              className={`relative max-h-[72vh] w-full flex items-center justify-center cursor-zoom-in transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
              }`}
            >
              <img
                src={work.imageUrl}
                alt={work.title}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain shadow-[0_20px_50px_-20px_rgba(17,17,19,0.22)]"
              />
            </div>
          ) : (
            <div
              className="w-full h-full min-h-[38vh] lg:min-h-[58vh] rounded-2xl flex flex-col items-center justify-center p-8 sm:p-12 text-center shadow-[0_20px_50px_-24px_rgba(17,17,19,0.2)]"
              style={{ background: work.palette.bg }}
            >
              <span
                className="text-xs font-medium tracking-[0.14em] mb-4"
                style={{ color: work.palette.subtext }}
              >
                {work.deliverable}
              </span>
              <h4
                className="font-display text-3xl sm:text-4xl font-semibold leading-tight max-w-md text-balance"
                style={{ color: work.palette.text }}
              >
                {work.title}
              </h4>
              {onAttachImage && (
                <div className="mt-8">
                  <MagneticButton
                    type="button"
                    variant="secondary"
                    size="md"
                    onClick={() => onAttachImage(work.id)}
                  >
                    <Upload className="w-4 h-4 text-[#7A101E]" />
                    <span>Attach Original Artwork</span>
                  </MagneticButton>
                </div>
              )}
            </div>
          )}

          {onPrev && onNext && (
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between pointer-events-none">
              <div className="pointer-events-auto">
                <MagneticButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onPrev();
                  }}
                  aria-label="Previous work"
                  className="!p-2.5"
                >
                  <ChevronLeft className="w-4 h-4" />
                </MagneticButton>
              </div>
              <div className="pointer-events-auto">
                <MagneticButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNext();
                  }}
                  aria-label="Next work"
                  className="!p-2.5"
                >
                  <ChevronRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </div>
          )}
        </div>

        {/* Clean editorial metadata sidebar */}
        <div className="lg:w-80 shrink-0 p-6 md:p-8 flex flex-col justify-between bg-white/75 border-t lg:border-t-0 lg:border-l border-black/[0.06]">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-[#45454B]">
              <span>{work.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{work.year}</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#111113] leading-snug text-balance">
              {work.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#45454B]">
              {work.summary}
            </p>
          </div>

          <div className="pt-6 mt-6 border-t border-black/[0.07] space-y-3 text-xs text-[#45454B]">
            <div className="space-y-1">
              <p className="font-medium text-[#111113]">Deliverable</p>
              <p>{work.deliverable}</p>
            </div>
            {onAttachImage && (
              <MagneticButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => onAttachImage(work.id)}
                className="w-full"
              >
                <Upload className="w-3.5 h-3.5 text-[#7A101E]" />
                <span>{hasImage ? 'Replace Image' : 'Upload Artwork'}</span>
              </MagneticButton>
            )}
            <p className="text-[#45454B]/80">
              {hasImage
                ? 'Click the image to toggle zoom or press Esc to close.'
                : 'Attach your image file to view it in full zoom.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
