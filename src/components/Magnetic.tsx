import React, { useRef, useState } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  strength?: number;
  glowColor?: string;
  children: React.ReactNode;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  variant = 'primary',
  size = 'md',
  strength = 0.24,
  glowColor = 'rgba(122, 16, 30, 0.52)',
  className = '',
  children,
  onClick,
  ...rest
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [active, setActive] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setOffset({
      x: (relX - centerX) * strength,
      y: (relY - centerY) * strength,
    });
    setPointer({
      x: Math.max(0, Math.min(100, (relX / rect.width) * 100)),
      y: Math.max(0, Math.min(100, (relY / rect.height) * 100)),
    });
  };

  const handleEnter = () => setActive(true);
  const handleLeave = () => {
    setActive(false);
    setOffset({ x: 0, y: 0 });
    setPointer({ x: 50, y: 50 });
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-3.5 text-sm',
  }[size];

  const variantStyles = {
    primary:
      'bg-[#7A101E] text-white border border-[#5C0A15]/40 shadow-[0_8px_24px_-6px_rgba(122,16,30,0.45)] hover:bg-[#5C0A15]',
    secondary:
      'bg-white/75 backdrop-blur-xl text-[#111113] border border-[#111113]/12 shadow-[0_8px_24px_-8px_rgba(17,17,19,0.12)] hover:bg-white',
    ghost:
      'bg-white/45 backdrop-blur-md text-[#111113] border border-transparent hover:border-[#7A101E]/20 hover:bg-white/80',
  }[variant];

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="relative inline-flex items-center justify-center shrink-0"
    >
      {/* Backlight glow halo behind the button */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2.5 rounded-full transition-all duration-300 ease-out"
        style={{
          background: `radial-gradient(circle at ${pointer.x}% ${pointer.y}%, ${
            variant === 'primary' ? glowColor : 'rgba(122, 16, 30, 0.24)'
          } 0%, rgba(163, 29, 46, 0.14) 48%, transparent 76%)`,
          filter: 'blur(14px)',
          opacity: active ? 1 : variant === 'primary' ? 0.58 : 0.28,
          transform: `translate3d(${offset.x * 0.7}px, ${offset.y * 0.7 + 2}px, 0) scale(${
            active ? 1.18 : 0.96
          })`,
        }}
      />
      <button
        onClick={onClick}
        className={`relative z-10 inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-[background-color,border-color,box-shadow,transform] duration-200 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A101E] focus-visible:ring-offset-2 cursor-pointer ${sizeStyles} ${variantStyles} ${className}`}
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        }}
        {...rest}
      >
        {children}
      </button>
    </div>
  );
};

interface MagneticLinkButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  strength?: number;
  children: React.ReactNode;
}

export const MagneticLinkButton: React.FC<MagneticLinkButtonProps> = ({
  variant = 'primary',
  size = 'md',
  strength = 0.22,
  className = '',
  children,
  ...rest
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [active, setActive] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    setOffset({
      x: (relX - rect.width / 2) * strength,
      y: (relY - rect.height / 2) * strength,
    });
    setPointer({
      x: Math.max(0, Math.min(100, (relX / rect.width) * 100)),
      y: Math.max(0, Math.min(100, (relY / rect.height) * 100)),
    });
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-3.5 text-sm',
  }[size];

  const variantStyles =
    variant === 'primary'
      ? 'bg-[#7A101E] text-white border border-[#5C0A15]/40 shadow-[0_8px_24px_-6px_rgba(122,16,30,0.45)] hover:bg-[#5C0A15]'
      : 'bg-white/75 backdrop-blur-xl text-[#111113] border border-[#111113]/12 shadow-[0_8px_24px_-8px_rgba(17,17,19,0.12)] hover:bg-white';

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => {
        setActive(false);
        setOffset({ x: 0, y: 0 });
        setPointer({ x: 50, y: 50 });
      }}
      className="relative inline-flex items-center justify-center shrink-0"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2.5 rounded-full transition-all duration-300 ease-out"
        style={{
          background: `radial-gradient(circle at ${pointer.x}% ${pointer.y}%, ${
            variant === 'primary'
              ? 'rgba(122, 16, 30, 0.54)'
              : 'rgba(122, 16, 30, 0.24)'
          } 0%, rgba(163, 29, 46, 0.14) 48%, transparent 76%)`,
          filter: 'blur(14px)',
          opacity: active ? 1 : variant === 'primary' ? 0.55 : 0.26,
          transform: `translate3d(${offset.x * 0.7}px, ${offset.y * 0.7 + 2}px, 0) scale(${
            active ? 1.18 : 0.96
          })`,
        }}
      />
      <a
        className={`relative z-10 inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-[background-color,border-color,box-shadow,transform] duration-200 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A101E] focus-visible:ring-offset-2 ${sizeStyles} ${variantStyles} ${className}`}
        style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
        {...rest}
      >
        {children}
      </a>
    </div>
  );
};

interface MagneticFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  onClick?: () => void;
  strength?: number;
  ariaLabel?: string;
}

export const MagneticFrame: React.FC<MagneticFrameProps> = ({
  children,
  className = '',
  innerClassName = '',
  onClick,
  strength = 0.032,
  ariaLabel,
}) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);
  const [zoomBurst, setZoomBurst] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    setOffset({
      x: (relX - rect.width / 2) * strength,
      y: (relY - rect.height / 2) * strength,
    });
    setPointer({
      x: Math.max(0, Math.min(100, (relX / rect.width) * 100)),
      y: Math.max(0, Math.min(100, (relY / rect.height) * 100)),
    });
  };

  const handleTrigger = () => {
    if (!onClick) return;
    if (!prefersReducedMotion()) {
      setZoomBurst(true);
      window.setTimeout(() => {
        onClick();
        window.setTimeout(() => setZoomBurst(false), 260);
      }, 110);
    } else {
      onClick();
    }
  };

  return (
    <div
      ref={frameRef}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
      onClick={onClick ? handleTrigger : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleTrigger();
              }
            }
          : undefined
      }
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setOffset({ x: 0, y: 0 });
        setPointer({ x: 50, y: 50 });
      }}
      className={`group relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A101E] focus-visible:ring-offset-4 rounded-2xl ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {/* Diffused backlight glow behind clickable image card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[26px] transition-all duration-500 ease-out"
        style={{
          background: `radial-gradient(circle at ${pointer.x}% ${pointer.y}%, rgba(122, 16, 30, 0.34) 0%, rgba(163, 29, 46, 0.16) 44%, rgba(255, 255, 255, 0) 74%)`,
          filter: 'blur(26px)',
          opacity: hovered || zoomBurst ? 0.92 : 0.36,
          transform: `translate3d(${offset.x * 1.4}px, ${offset.y * 1.4 + 4}px, 0) scale(${
            zoomBurst ? 1.08 : hovered ? 1.03 : 0.98
          })`,
        }}
      />
      <div
        className={`relative z-10 h-full overflow-hidden rounded-2xl glass-surface transition-transform duration-300 ease-out ${
          zoomBurst ? 'click-zoom-active' : ''
        } ${innerClassName}`}
        style={{
          transform: zoomBurst
            ? undefined
            : `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${hovered ? 1.012 : 1})`,
        }}
      >
        {children}
      </div>
    </div>
  );
};
