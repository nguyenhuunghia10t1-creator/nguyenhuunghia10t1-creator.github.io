import React from 'react';
import { ArrowUp, LayoutGrid, QrCode } from 'lucide-react';
import { siteConfig } from '../../config/site.config';
import { usePresentation } from '../../context/PresentationContext';
import { Eyebrow } from '../ui/Primitives';

export const ClosingSection: React.FC = () => {
  const { setBmcOpen, setQrOpen, goToSceneById } = usePresentation();

  return (
    <footer id="closing" className="pitch-scene bg-[#111827] text-white pt-20 pb-28 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Main Thank-You Block & Primary Actions */}
        <div className="flex flex-wrap items-end justify-between gap-8 pb-12 border-b border-slate-800">
          <div className="max-w-2xl space-y-3">
            <Eyebrow text="KẾT MÀN · ĐỘI NGŨ NHÓM 1 · 22PFIEV2" dark accent="teal" />
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white leading-tight">
              Cảm ơn Cô và các bạn đã lắng nghe.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Dự án <strong>SmartBMS-AI</strong> — Mạch BMS thông minh tích hợp AI cho xưởng đóng
              pin xe điện. Mời Cô và các bạn cùng trao đổi thêm.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setBmcOpen(true)}
              className="tactile-btn-primary px-5 py-3 text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Xem 9 khối BMC (B)</span>
            </button>
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="px-4 py-3 rounded-[5px] border-2 border-slate-600 bg-slate-800 hover:bg-slate-700 text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <QrCode className="w-4 h-4 text-[#2DD4BF]" />
              <span>Mã QR (R)</span>
            </button>
          </div>
        </div>

        {/* Footer Wordmark & Back-to-Top */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-slate-700 select-none">
            SMARTBMS<span className="text-[#0D9488]">-AI</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <span>
              {siteConfig.university} · GVHD: {siteConfig.instructor}
            </span>
            <button
              type="button"
              onClick={() => goToSceneById('hero')}
              className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-white font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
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
