import React from 'react';
import { usePresentation } from '../../context/PresentationContext';

const BADGE_STYLE: Record<string, { bg: string; text: string; border: string }> = {
  E1: { bg: '#CCFBF1', text: '#0F766E', border: '#0D9488' },
  E2: { bg: '#E0F2FE', text: '#0369A1', border: '#0284C7' },
  EST: { bg: '#FEF3C7', text: '#B45309', border: '#D97706' },
  H: { bg: '#FFEDD5', text: '#C2410C', border: '#EA580C' },
  E3: { bg: '#EDE9FE', text: '#6D28D9', border: '#7C3AED' },
  'LB/TECH': { bg: '#E2E8F0', text: '#0F172A', border: '#334155' },
};

export const EvidenceBadge: React.FC<{ code: string; query?: string; dark?: boolean }> = ({
  code,
  query,
  dark,
}) => {
  const { openVault } = usePresentation();
  const clean = code.replace(/[\[\]]/g, '').trim();
  const style = BADGE_STYLE[clean] ?? BADGE_STYLE.H;

  return (
    <button
      type="button"
      onClick={() => openVault({ tab: query ? 'ledger' : 'audit', query: query ?? '' })}
      title={`Bấm xem định nghĩa nhãn [${clean}] & sổ minh chứng`}
      className="inline-flex items-center font-mono-tech text-[11px] font-bold px-1.5 py-0.5 rounded-[3px] border align-middle cursor-pointer hover:scale-105 transition-transform"
      style={{
        backgroundColor: dark ? 'rgba(255,255,255,0.1)' : style.bg,
        color: dark ? '#F8FAFC' : style.text,
        borderColor: dark ? 'rgba(255,255,255,0.28)' : style.border,
      }}
    >
      [{clean}]
    </button>
  );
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

/**
 * Renders inline text turning [E1], [E2], [EST], [H], [E3], [LB/TECH] into clickable evidence badges
 */
export const TextWithBadges: React.FC<{ text: string; dark?: boolean }> = ({ text, dark }) => {
  const parts = text.split(/(\[(?:E1|E2|E3|EST|H|LB\/TECH)\])/g);
  return (
    <>
      {parts.map((part, i) => {
        if (/^\[(?:E1|E2|E3|EST|H|LB\/TECH)\]$/.test(part)) {
          return (
            <span key={i} className="mx-0.5">
              <EvidenceBadge code={part} dark={dark} />
            </span>
          );
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </>
  );
};
