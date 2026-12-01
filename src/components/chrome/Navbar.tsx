import React from 'react';
import {
  Cpu,
  LayoutGrid,
  Presentation,
  QrCode,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { usePresentation } from '../../context/PresentationContext';
import { siteConfig } from '../../config/site.config';

export const Navbar: React.FC = () => {
  const { mode, toggleMode, goToSceneById, openVault, setBmcOpen, setQrOpen } =
    usePresentation();

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b-2 border-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 min-h-16 py-2 flex items-center justify-between gap-3">
        {/* Brand Emblem */}
        <button
          type="button"
          onClick={() => goToSceneById('hero')}
          className="flex items-center gap-2.5 group cursor-pointer text-left shrink-0"
        >
          <span className="w-9 h-9 rounded-[5px] bg-[#111827] text-[#FAF7F2] flex items-center justify-center border-2 border-[#111827] shadow-[2.5px_2.5px_0px_#E85D3F] group-hover:translate-x-[-1px] group-hover:translate-y-[-1px] transition-transform shrink-0">
            <Cpu className="w-5 h-5 text-[#2DD4BF]" />
          </span>
          <div className="leading-tight">
            <div className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#111827] flex items-center gap-1.5 whitespace-nowrap">
              <span>{siteConfig.projectName}</span>
              <span className="font-mono-tech text-[10px] font-bold bg-[#F5B82E] text-[#111827] px-1.5 py-0.5 rounded-[3px] border border-[#111827]">
                {siteConfig.productBadge}
              </span>
            </div>
            <div className="hidden sm:block font-mono-tech text-[10px] text-slate-600 uppercase tracking-wider whitespace-nowrap">
              22PFIEV2 · NHÓM 1 · DUT
            </div>
          </div>
        </button>

        {/* Center Quick Story Links (Desktop Explorer) */}
        <nav className="hidden lg:flex items-center gap-0.5 text-[13px] font-semibold text-slate-700">
          {[
            { id: 'cs', label: 'CS' },
            { id: 'vp', label: 'VP' },
            { id: 'ch', label: 'CH' },
            { id: 'cr', label: 'CR' },
            { id: 'revenue', label: 'R$' },
            { id: 'ka-kr', label: 'KA·KR' },
            { id: 'kp', label: 'KP' },
            { id: 'cost', label: 'C$' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goToSceneById(item.id)}
              className="px-2.5 py-1.5 rounded-[4px] whitespace-nowrap hover:bg-[#111827]/5 hover:text-[#111827] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setBmcOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold whitespace-nowrap rounded-[4px] border-2 border-[#111827] bg-white hover:bg-[#F5B82E]/25 transition-colors cursor-pointer"
            title="Mở Sơ đồ 9 khối BMC (phím B)"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
            <span>9 khối BMC</span>
            <kbd className="hidden xl:inline font-mono-tech text-[10px] px-1 bg-slate-100 border border-slate-300 rounded">
              B
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => openVault()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold whitespace-nowrap rounded-[4px] border-2 border-[#111827] bg-white hover:bg-[#CCFBF1] transition-colors cursor-pointer"
            title="Mở Kho Minh chứng & Phản biện (phím Q hoặc Ctrl+K)"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
            <span className="hidden sm:inline">Phản biện</span>
            <kbd className="hidden xl:inline font-mono-tech text-[10px] px-1 bg-slate-100 border border-slate-300 rounded">
              Q
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleMode}
            className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold whitespace-nowrap rounded-[4px] border-2 border-[#111827] transition-colors cursor-pointer ${
              mode === 'present'
                ? 'bg-[#111827] text-[#F5B82E]'
                : 'bg-white text-[#111827] hover:bg-slate-100'
            }`}
            title="Chuyển chế độ Máy chiếu / Khám phá (phím P)"
          >
            {mode === 'present' ? (
              <>
                <Smartphone className="w-3.5 h-3.5 shrink-0" />
                <span>Tắt chiếu</span>
              </>
            ) : (
              <>
                <Presentation className="w-3.5 h-3.5 text-[#E85D3F] shrink-0" />
                <span>Máy chiếu</span>
              </>
            )}
            <kbd className="hidden xl:inline font-mono-tech text-[10px] px-1 bg-slate-200/20 border border-current/30 rounded">
              P
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setQrOpen(true)}
            className="tactile-btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer"
            title="Phóng to mã QR cho lớp quét (phím R)"
          >
            <QrCode className="w-3.5 h-3.5 shrink-0" />
            <span>QR</span>
          </button>
        </div>
      </div>
    </header>
  );
};
