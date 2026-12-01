import React from 'react';
import { ArrowUpRight, LayoutGrid } from 'lucide-react';
import { getAllBmcBlocks } from '../../lib/contentLoader';
import { usePresentation } from '../../context/PresentationContext';
import { Eyebrow } from '../ui/Primitives';

const BLOCK_TO_SCENE: Record<string, string> = {
  kp: 'kp',
  ka: 'ka-kr',
  kr: 'ka-kr',
  vp: 'vp',
  cr: 'cr',
  ch: 'ch',
  cs: 'cs',
  cost: 'cost',
  revenue: 'revenue',
};

export const BmcGridCanvas: React.FC<{ onJump?: () => void }> = ({ onJump }) => {
  const blocks = getAllBmcBlocks();
  const { goToSceneById } = usePresentation();

  const byId = (id: string) => blocks.find((b) => b.id === id);

  const renderCell = (id: string, accent: string, extraClass = '') => {
    const b = byId(id);
    if (!b) return null;
    return (
      <button
        type="button"
        onClick={() => {
          goToSceneById(BLOCK_TO_SCENE[id] ?? 'hero');
          onJump?.();
        }}
        className={`group text-left bg-white border-2 border-[#111827] rounded-[5px] p-3.5 shadow-[3px_3px_0px_#111827] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_#0D9488] transition-all flex flex-col justify-between cursor-pointer ${extraClass}`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span
              className="font-mono-tech text-[11px] font-extrabold px-2 py-0.5 rounded text-white"
              style={{ backgroundColor: accent }}
            >
              {b.code}
            </span>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#E85D3F] transition-colors" />
          </div>
          <div className="font-display font-bold text-xs sm:text-sm text-[#111827] mb-1.5">
            {b.title.split('—')[1]?.trim() ?? b.title}
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">{b.bmcSummary}</p>
        </div>

        <div className="mt-3 pt-2 border-t border-dashed border-slate-200 flex items-center justify-between text-[11px]">
          <span className="font-semibold text-[#0F766E] truncate">{b.speaker}</span>
          <span className="font-mono-tech text-[10px] text-slate-400 shrink-0">
            {b.kpis[0]?.value}
          </span>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-3">
      {/* Classic 5-column Osterwalder Top Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
        {renderCell('kp', '#334155', 'lg:row-span-2')}
        {renderCell('ka', '#0F766E')}
        {renderCell('vp', '#E85D3F', 'lg:row-span-2 bg-[#FFFBF2]')}
        {renderCell('cr', '#0284C7')}
        {renderCell('cs', '#0D9488', 'lg:row-span-2')}
        {renderCell('kr', '#1E293B')}
        {renderCell('ch', '#D97706')}
      </div>
      {/* Classic 2-column Bottom Financial Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {renderCell('cost', '#B45309')}
        {renderCell('revenue', '#0D9488')}
      </div>
    </div>
  );
};

export const BmcOverviewSection: React.FC = () => {
  return (
    <section id="bmc" className="pitch-scene bg-[#FAF7F2] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="max-w-3xl">
            <Eyebrow text="TỔNG THỂ · BUSINESS MODEL CANVAS · 9 KHỐI HỢP NHẤT" accent="coral" />
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#111827] leading-tight mb-2">
              Bức tranh tổng thể 9 khối SmartBMS Core 48V–40A
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Bấm trực tiếp vào bất kỳ ô nào để nhảy tới chương thuyết trình tương ứng. Toàn bộ 9
              khối đã được khóa chéo nhất quán số liệu.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold bg-[#111827] text-[#F5B82E] px-3 py-1.5 rounded-[4px]">
            <LayoutGrid className="w-4 h-4" />
            <span>MỞ NHANH BẤT KỲ LÚC NÀO: PHÍM B</span>
          </div>
        </div>

        <BmcGridCanvas />
      </div>
    </section>
  );
};
