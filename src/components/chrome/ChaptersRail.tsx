import React, { useState } from 'react';
import {
  ChevronUp,
  Compass,
  LayoutGrid,
  PanelLeftClose,
  PanelLeftOpen,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { siteConfig } from '../../config/site.config';
import { usePresentation } from '../../context/PresentationContext';

export const ChaptersRail: React.FC = () => {
  const { activeScene, goToScene, mode, openVault, setBmcOpen, setQrOpen } = usePresentation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopExpanded, setDesktopExpanded] = useState(false);

  return (
    <>
      {/* Desktop Floating Left Chapters Rail — compact 48px pill rail by default so it NEVER overlaps content */}
      <aside
        aria-label="Điều hướng chương"
        className="hidden 2xl:flex fixed left-2.5 top-1/2 -translate-y-1/2 z-30 flex-col items-start pointer-events-auto"
      >
        <div className="bg-[#FAF7F2]/96 backdrop-blur-sm border-2 border-[#111827] rounded-[7px] shadow-[3px_3px_0px_#111827] p-1.5 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => setDesktopExpanded((v) => !v)}
            className="flex items-center justify-between gap-2 px-1 py-1 mb-0.5 border-b border-dashed border-[#F5B82E] text-slate-600 hover:text-[#111827] cursor-pointer"
            title={desktopExpanded ? 'Thu gọn thanh chương' : 'Mở rộng tên chương'}
          >
            {desktopExpanded ? (
              <>
                <span className="font-mono-tech text-[9px] font-extrabold uppercase tracking-widest">
                  CHƯƠNG
                </span>
                <PanelLeftClose className="w-3.5 h-3.5 shrink-0" />
              </>
            ) : (
              <PanelLeftOpen className="w-3.5 h-3.5 mx-auto" />
            )}
          </button>

          {siteConfig.scenes.map((scene) => {
            const isActive = activeScene === scene.index;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => {
                  goToScene(scene.index);
                  setDesktopExpanded(false);
                }}
                className={`group relative flex items-center gap-2 rounded-[4px] p-1 text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#E85D3F] text-white shadow-[2px_2px_0px_#111827]'
                    : 'text-slate-700 hover:bg-[#111827]/8'
                }`}
              >
                <span
                  className={`font-mono-tech text-[10px] font-bold w-6 h-6 rounded-[3px] flex items-center justify-center border shrink-0 ${
                    isActive
                      ? 'bg-[#111827] text-[#F5B82E] border-[#111827]'
                      : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  {String(scene.index + 1).padStart(2, '0')}
                </span>

                {desktopExpanded ? (
                  <span className="text-[11px] font-bold whitespace-nowrap pr-1.5">
                    {scene.shortLabel}
                  </span>
                ) : (
                  <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-full ml-2.5 top-1/2 -translate-y-1/2 bg-[#111827] text-white font-mono-tech text-[11px] font-bold whitespace-nowrap px-2.5 py-1 rounded-[4px] border border-slate-700 shadow-[3px_3px_0px_#0D9488] z-50">
                    {String(scene.index + 1).padStart(2, '0')} · {scene.shortLabel}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Mobile Bottom Dock (Explorer on phones scanned via QR) */}
      {mode === 'explore' && (
        <div className="lg:hidden fixed bottom-3 left-3 right-3 z-40">
          {mobileMenuOpen && (
            <div className="mb-2 bg-[#FAF7F2] border-2 border-[#111827] rounded-[6px] shadow-[4px_4px_0px_#111827] p-3 max-h-[55vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-200">
                <span className="font-mono-tech text-[11px] font-bold uppercase text-slate-600">
                  Nhảy nhanh {siteConfig.scenes.length} cảnh thuyết trình
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs font-bold text-[#E85D3F]"
                >
                  Đóng
                </button>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {siteConfig.scenes.map((scene) => (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => {
                      goToScene(scene.index);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-2.5 py-2 rounded-[4px] border text-left text-xs font-semibold ${
                      activeScene === scene.index
                        ? 'bg-[#E85D3F] text-white border-[#111827]'
                        : 'bg-white text-slate-800 border-slate-300'
                    }`}
                  >
                    <span className="font-mono-tech text-[10px] opacity-80 block">
                      {String(scene.index + 1).padStart(2, '0')} · {scene.shortLabel}
                    </span>
                    <span className="line-clamp-1">{scene.chapterTitle}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="bg-[#111827] text-white border-2 border-[#111827] rounded-[8px] shadow-[4px_4px_0px_#0D9488] px-2.5 py-2 flex items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex-1 flex items-center gap-2 px-2 py-1 rounded bg-white/10 text-left min-w-0"
            >
              <Compass className="w-4 h-4 text-[#F5B82E] shrink-0" />
              <div className="min-w-0">
                <div className="font-mono-tech text-[10px] text-slate-300">
                  {String(activeScene + 1).padStart(2, '0')}/{siteConfig.scenes.length} · CHƯƠNG
                </div>
                <div className="text-xs font-bold truncate">
                  {siteConfig.scenes[activeScene]?.chapterTitle}
                </div>
              </div>
              <ChevronUp
                className={`w-4 h-4 shrink-0 transition-transform ${
                  mobileMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => setBmcOpen(true)}
              className="px-2.5 py-2 rounded bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center gap-1"
              title="9 khối BMC"
            >
              <LayoutGrid className="w-4 h-4 text-[#2DD4BF]" />
              <span className="text-[11px]">BMC</span>
            </button>

            <button
              type="button"
              onClick={() => openVault()}
              className="px-2.5 py-2 rounded bg-[#0D9488] text-white text-xs font-bold flex items-center gap-1"
              title="Kho phản biện"
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="text-[11px]">Q&A</span>
            </button>

            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="p-2 rounded bg-[#E85D3F] text-white"
              title="Mã QR"
            >
              <QrCode className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
