import React from 'react';

interface LogoProps {
  className?: string;
}

/** Canva: Teal-cyan to violet gradient circle with italic calligraphic white "C" */
export const CanvaLogo: React.FC<LogoProps> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="canvaExactGrad" x1="8" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00C4CC" />
        <stop offset="48%" stopColor="#2684FF" />
        <stop offset="100%" stopColor="#7D2AE8" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="30" fill="url(#canvaExactGrad)" />
    <path
      d="M42.4 39.8c-1.8 4.4-6.3 7.9-12.1 7.9-6.6 0-11-4.8-10.3-12.7.7-8.2 7.2-17.8 16.5-17.8 4.2 0 7.1 2.2 6.8 5.2-.2 2.1-1.6 3.5-3.2 3.5-1.5 0-2.5-.9-2.4-2.5.1-1.1.3-1.9.3-2.5 0-.8-.7-1.4-1.9-1.4-5.2 0-9.6 7.4-10.2 14.3-.5 5.4 1.8 9.2 6.2 9.2 3.8 0 6.8-2.5 8.5-5.7.5-.9 1.3-1.2 2-.8.7.4.9 1.3-.2 3.3Z"
      fill="#FFFFFF"
    />
  </svg>
);

/** ibisPaint X: Deep cobalt rounded squircle with cream "i" + "p" featuring 12-segment color wheel */
export const IbisPaintLogo: React.FC<LogoProps> = ({ className = 'w-12 h-12' }) => {
  const wheelColors = [
    '#E53935', // 12-1 o'clock red
    '#EC407A', // pink-rose
    '#7E57C2', // violet
    '#3B82F6', // blue
    '#42A5F5', // sky blue
    '#26C6DA', // teal-cyan
    '#668B2E', // olive green
    '#8BC34A', // light green
    '#D4E157', // lime yellow
    '#FFCA28', // golden yellow
    '#FB8C00', // orange
    '#F4511E', // deep orange-red
  ];

  const cx = 38.5;
  const cy = 28;
  const rOuter = 13.5;
  const rInner = 6.2;

  const describeArcSegment = (startDeg: number, endDeg: number) => {
    const gap = 1.6;
    const s = ((startDeg + gap) * Math.PI) / 180;
    const e = ((endDeg - gap) * Math.PI) / 180;
    const x1 = cx + rOuter * Math.cos(s);
    const y1 = cy + rOuter * Math.sin(s);
    const x2 = cx + rOuter * Math.cos(e);
    const y2 = cy + rOuter * Math.sin(e);
    const x3 = cx + rInner * Math.cos(e);
    const y3 = cy + rInner * Math.sin(e);
    const x4 = cx + rInner * Math.cos(s);
    const y4 = cy + rInner * Math.sin(s);
    return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${rOuter} ${rOuter} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L ${x3.toFixed(2)} ${y3.toFixed(2)} A ${rInner} ${rInner} 0 0 0 ${x4.toFixed(2)} ${y4.toFixed(2)} Z`;
  };

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#004D99" />
      {/* Cream "i" dot and stem */}
      <circle cx="16.2" cy="21" r="3.4" fill="#FDFBF0" />
      <rect x="13" y="27.2" width="6.4" height="22" rx="3.2" fill="#FDFBF0" />
      {/* Cream "p" stem flowing into color wheel ring */}
      <rect x="23" y="27.2" width="6.4" height="22" rx="3.2" fill="#FDFBF0" />
      <circle cx={cx} cy={cy} r={rOuter + 1.5} fill="#FDFBF0" />
      <circle cx={cx} cy={cy} r={rInner - 0.8} fill="#004D99" />
      {wheelColors.map((color, idx) => {
        const start = -90 + idx * 30;
        return <path key={color} d={describeArcSegment(start, start + 30)} fill={color} />;
      })}
    </svg>
  );
};

/** Affinity by Canva: Lime-green rounded square with bold black calligraphic lowercase "a" */
export const AffinityLogo: React.FC<LogoProps> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="60" height="60" rx="16" fill="#9FF064" />
    {/* Distinctive Affinity by Canva black calligraphic "a" */}
    <path
      d="M17.5 13.8c8.5-3.2 19.6-3.1 26.8 1.4 3.7 2.3 5 6.8 2.2 10.6-2.8 3.8-8.8 5.8-14.3 7.6-5.6 1.8-9.8 4.4-9.8 8.3 0 3.7 3.1 5.6 6.8 5.2 4.1-.4 7.7-4.3 10.8-10.3l2.9-5.8V50H35.2l2.1-6.9c-3.6 4.7-8.7 8-14.8 8-7.4 0-12.5-4.7-12.5-10.9 0-7.7 6.3-11.6 14.9-14.3 6.2-1.9 11.4-3.7 11.4-7 0-2.6-2.6-4.1-6.4-4.1-4.8 0-8.8 2.4-12.4 6.1v-7.1Z"
      fill="#0B1116"
    />
    {/* Crisp subtle green inner notch echoing the right leg stroke */}
    <path
      d="M42.8 28.8v18.4"
      stroke="#9FF064"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <path
      d="M44 26.5l4.4 23.5H39.4L44 26.5Z"
      fill="#0B1116"
    />
  </svg>
);

/** Pinterest: Classic crimson circle with stylized white "P" */
export const PinterestLogo: React.FC<LogoProps> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="30" fill="#E60023" />
    <path
      d="M32.8 14.5c-9.8 0-15.2 6.8-15.2 14.2 0 3.5 1.9 7.8 4.8 9.2.5.2.8.1.9-.3.1-.3.5-1.9.7-2.6.1-.3 0-.6-.2-.9-1-1.2-1.8-3.4-1.8-5.4 0-5.2 4-10.3 10.8-10.3 5.9 0 10 4 10 9.6 0 6.4-3.2 10.8-7.4 10.8-2.3 0-4.1-1.9-3.5-4.3.7-2.8 2-5.9 2-7.9 0-1.8-1-3.4-3-3.4-2.4 0-4.3 2.5-4.3 5.8 0 2.1.7 3.5.7 3.5s-2.4 10.3-2.9 12.2c-.8 3.6-.1 8.4-.1 8.9 0 .3.3.4.5.2.2-.3 3.2-4 4.2-7.6.3-1 1.6-6.2 1.6-6.2.8 1.6 3.3 2.9 5.9 2.9 7.8 0 13.4-7.2 13.4-16.1 0-8.6-7-15.4-17.1-15.4Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const SoftwareLogo: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-12 h-12',
}) => {
  switch (id) {
    case 'canva':
      return <CanvaLogo className={className} />;
    case 'ibispaint':
      return <IbisPaintLogo className={className} />;
    case 'affinity':
      return <AffinityLogo className={className} />;
    case 'pinterest':
      return <PinterestLogo className={className} />;
    default:
      return null;
  }
};
