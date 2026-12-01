import React from 'react';
import { ArrowUp, LayoutGrid, QrCode, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../../config/site.config';
import { usePresentation } from '../../context/PresentationContext';
import { Eyebrow } from '../ui/Primitives';

export const ClosingSection: React.FC = () => {
  const { openVault, setBmcOpen, setQrOpen, goToSceneById } = usePresentation();

  return (
    <footer id="closing" className="pitch-scene bg-[#111827] text-white pt-16 pb-28 sm:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top CTA & Defense Readiness */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-slate-800 pb-8">
          <div className="max-w-2xl space-y-2">
            <Eyebrow text="KẾT MÀN · ĐỘI NGŨ 22PFIEV2 · SẴN SÀNG PHẢN BIỆN" dark accent="teal" />
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white leading-tight">
              Cảm ơn Cô và các bạn đã lắng nghe.
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Mời Cô đặt câu hỏi phản biện — nhóm đã chuẩn bị sẵn <strong>16 thẻ Q&amp;A</strong>,{' '}
              <strong>sổ minh chứng E01–E10</strong> và <strong>nhật ký hợp nhất số liệu</strong>.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => openVault({ tab: 'qa' })}
              className="tactile-btn-primary px-5 py-3 text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Mở Kho Phản biện (Q)</span>
            </button>
            <button
              type="button"
              onClick={() => setBmcOpen(true)}
              className="px-4 py-3 rounded-[5px] border-2 border-slate-600 bg-slate-800 hover:bg-slate-700 text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4 text-[#F5B82E]" />
              <span>9 khối BMC (B)</span>
            </button>
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="px-4 py-3 rounded-[5px] border-2 border-slate-600 bg-slate-800 hover:bg-slate-700 text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <QrCode className="w-4 h-4 text-[#2DD4BF]" />
              <span>Mã QR (R)</span>
            </button>
          </div>
        </div>

        {/* 7-Member Roster Grid */}
        <div className="space-y-3">
          <div className="font-mono-tech text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            THỨ TỰ TRÌNH BÀY &amp; PHÂN CÔNG 7 THÀNH VIÊN ({siteConfig.classGroup})
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {siteConfig.team.map((m, idx) => (
              <div
                key={m.mssv}
                className="bg-slate-900 border border-slate-700 rounded-[6px] p-3.5 flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] font-extrabold bg-[#0D9488] text-white px-2 py-0.5 rounded">
                    #{idx + 1} · {m.blocks}
                  </span>
                  <span className="font-mono-tech text-[10px] text-slate-400">{m.mssv}</span>
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-white">{m.name}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Oversized Wordmark Footer */}
        <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-slate-700 select-none">
            SMARTBMS-AI <span className="text-[#0D9488]">48V–40A</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span>
              {siteConfig.university} · GVHD: {siteConfig.instructor}
            </span>
            <button
              type="button"
              onClick={() => goToSceneById('hero')}
              className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Đầu trang</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
