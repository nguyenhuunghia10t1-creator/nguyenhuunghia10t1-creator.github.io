import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  QrCode,
  ShieldCheck,
  Timer,
  X,
} from 'lucide-react';
import { siteConfig } from '../../config/site.config';
import { usePresentation } from '../../context/PresentationContext';

export const PresenterHUD: React.FC = () => {
  const {
    mode,
    setMode,
    activeScene,
    nextScene,
    prevScene,
    openVault,
    setBmcOpen,
    setQrOpen,
  } = usePresentation();

  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [running]);

  if (mode !== 'present') return null;

  const current = siteConfig.scenes[activeScene] ?? siteConfig.scenes[0];
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[min(96vw,960px)]">
      <div className="bg-[#111827]/96 backdrop-blur-md text-white border-2 border-[#334155] rounded-[8px] shadow-[6px_6px_0px_#E85D3F] px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Scene Stepper */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevScene}
            disabled={activeScene === 0}
            className="w-8 h-8 rounded bg-white/10 hover:bg-white/20 disabled:opacity-35 flex items-center justify-center cursor-pointer"
            title="Cảnh trước (←)"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="font-mono-tech text-xs font-bold px-2 py-1 rounded bg-[#E85D3F] text-white">
            {String(activeScene + 1).padStart(2, '0')} / {siteConfig.scenes.length}
          </div>
          <button
            type="button"
            onClick={nextScene}
            disabled={activeScene === siteConfig.scenes.length - 1}
            className="w-8 h-8 rounded bg-white/10 hover:bg-white/20 disabled:opacity-35 flex items-center justify-center cursor-pointer"
            title="Cảnh tiếp (→ hoặc Space)"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Speaker Handoff Indicator */}
        <div className="flex-1 min-w-[200px] text-xs sm:text-sm leading-tight">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#0D9488] text-white font-bold">
              ĐANG TRÌNH BÀY
            </span>
            <span className="font-bold text-white">{current.speaker}</span>
            <span className="hidden md:inline text-slate-400">·</span>
            <span className="hidden md:inline text-slate-300 text-xs">
              Tiếp theo: <strong className="text-[#F5B82E]">{current.nextSpeaker}</strong>
            </span>
          </div>
        </div>

        {/* Quick Stage Tools */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (running) setRunning(false);
              else setRunning(true);
            }}
            onDoubleClick={() => {
              setRunning(false);
              setSeconds(0);
            }}
            className={`px-2 py-1.5 rounded font-mono-tech text-xs font-bold flex items-center gap-1 border cursor-pointer ${
              running
                ? 'bg-[#F5B82E] text-[#111827] border-[#F5B82E]'
                : 'bg-white/10 text-slate-200 border-white/15 hover:bg-white/20'
            }`}
            title="Bấm để chạy/tạm dừng đồng hồ · Nhấp đúp để đặt lại 00:00"
          >
            <Timer className="w-3.5 h-3.5" />
            <span>
              {mins}:{secs}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setQrOpen(true)}
            className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
            title="Phóng to QR (R)"
          >
            <QrCode className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setBmcOpen(true)}
            className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
            title="9 khối BMC (B)"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => openVault()}
            className="p-1.5 rounded bg-[#0D9488] hover:bg-[#0F766E] text-white cursor-pointer"
            title="Kho Phản biện (Q)"
          >
            <ShieldCheck className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMode('explore')}
            className="p-1.5 rounded bg-white/10 hover:bg-rose-500 text-slate-200 cursor-pointer"
            title="Thoát Chế độ Máy chiếu (P)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
