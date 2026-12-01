import React from 'react';

export const EvidenceBadge: React.FC<{ code: string; query?: string; dark?: boolean }> = () => {
  return null;
};

export const Eyebrow: React.FC<{ text: string; dark?: boolean; accent?: 'coral' | 'teal' }> = ({
  text,
  dark = false,
  accent = 'coral',
}) => (
  <div className="inline-flex items-center gap-2 mb-3">
    <span
      className="inline-block w-2.5 h-2.5 rounded-[2px]"
      style={{ backgroundColor: accent === 'coral' ? '#E85D3F' : '#0D9488' }}
    />
    <span
      className={`font-mono-tech text-xs font-bold tracking-[0.14em] uppercase ${
        dark ? 'text-slate-300' : 'text-slate-600'
      }`}
    >
      {text}
    </span>
  </div>
);

/**
 * 2-row stepped-pixel seam transition directly inspired by nowaplanet.com
 */
export const SectionSeam: React.FC<{ from: string; to: string }> = ({ from, to }) => (
  <div
    className="seam-dither select-none pointer-events-none"
    style={{ backgroundColor: from }}
    aria-hidden="true"
  >
    <div
      className="h-2 w-full"
      style={{
        backgroundImage: `repeating-linear-gradient(90deg, ${to} 0 16px, transparent 16px 32px)`,
      }}
    />
    <div
      className="h-2 w-full"
      style={{
        backgroundImage: `repeating-linear-gradient(90deg, transparent 0 8px, ${to} 8px 32px)`,
      }}
    />
  </div>
);

export const TextWithBadges: React.FC<{ text: string; dark?: boolean }> = ({ text }) => {
  const cleaned = text.replace(/\s*\[(?:E1|E2|E3|EST|H|LB\/TECH)\]/g, '');
  return <>{cleaned}</>;
};
