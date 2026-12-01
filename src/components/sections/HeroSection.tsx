import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  LayoutGrid,
  Maximize2,
  Presentation,
  QrCode,
  X,
  Zap,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { siteConfig } from '../../config/site.config';
import { usePresentation } from '../../context/PresentationContext';
import { Eyebrow } from '../ui/Primitives';

const HERO_PILLS = [
  { label: 'Giá sỉ B2B (MOQ 5–10)', value: '850k / bộ' },
  { label: 'Hòa vốn tiền mặt', value: '30 bộ / tháng' },
  { label: 'SOH Lab LFP @30°C', value: '0,8973 pp' },
  { label: 'Vốn mồi (7 SV)', value: '96,25 triệu' },
];

export const HeroSection: React.FC = () => {
  const { setMode, goToSceneById, setQrOpen, setBmcOpen, publicShareUrl } = usePresentation();
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomOpen]);

  return (
    <section
      id="hero"
      className="pitch-scene relative bg-[#FAF7F2] bg-tech-grid-light pt-8 pb-16 sm:pt-12 sm:pb-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Academic Context Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-7 border-b border-dashed border-slate-300">
          <div className="flex items-center gap-3">
            <img
              src="./media/logo-dut.jpg"
              alt="Logo ĐH Bách khoa ĐHĐN"
              className="w-9 h-9 rounded object-cover border border-[#111827] bg-white"
            />
            <img
              src="./media/logo-pfiev.png"
              alt="Logo PFIEV"
              className="h-8 w-auto object-contain"
            />
            <div className="text-xs leading-tight">
              <div className="font-bold text-[#111827]">{siteConfig.university}</div>
              <div className="text-slate-600">
                {siteConfig.course} · <strong>{siteConfig.classGroup}</strong> · GVHD:{' '}
                {siteConfig.instructor}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono-tech text-[11px] font-bold">
            <span className="px-2.5 py-1 rounded bg-[#E8F3EC] text-[#0F766E] border border-[#0D9488]">
              100% B2B NICHE · FABLESS-LITE
            </span>
          </div>
        </div>

        {/* Main 12-Col Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0.92, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-7 space-y-5"
          >
            <Eyebrow text="SMARTBMS CORE 48V–40A · APP TIẾNG VIỆT · HỖ TRỢ ĐÀ NẴNG" accent="coral" />

            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[52px] text-[#111827] leading-[1.08] tracking-tight">
              Mạch BMS thông minh{' '}
              <span className="amber-highlight">tích hợp AI</span> cho xưởng đóng pin xe điện.
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
              Giải pháp 3 trụ cột — <strong>SmartBMS Core 13S–16S</strong> (bảo vệ phần cứng độc
              lập), <strong>App BLE tiếng Việt</strong> có Nhật ký sự kiện <em>Event Log</em> và{' '}
              <strong>hỗ trợ kỹ thuật tại Đà Nẵng</strong> — giúp xưởng nâng chất lượng pack{' '}
              <strong>5,5–9,0 triệu</strong> và giảm tranh chấp bảo hành.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setMode('present');
                  goToSceneById('spine');
                }}
                className="tactile-btn-primary px-5 py-3 text-sm sm:text-base inline-flex items-center gap-2 cursor-pointer"
              >
                <Presentation className="w-4 h-4" />
                <span>Bắt đầu thuyết trình</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="tactile-btn-secondary px-4 py-3 text-sm sm:text-base inline-flex items-center gap-2 cursor-pointer"
              >
                <QrCode className="w-4 h-4 text-[#0D9488]" />
                <span>Phóng to QR (R)</span>
              </button>

              <button
                type="button"
                onClick={() => setBmcOpen(true)}
                className="px-4 py-3 text-sm font-bold text-[#0F766E] hover:text-[#111827] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <LayoutGrid className="w-4 h-4" />
                <span>9 khối BMC (B)</span>
              </button>
            </div>

            {/* 4 Key Proof Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
              {HERO_PILLS.map((pill) => (
                <div key={pill.label} className="tactile-card p-3.5 flex flex-col justify-between gap-1.5">
                  <span className="font-mono-tech text-[10px] font-bold text-slate-500 uppercase leading-tight">
                    {pill.label}
                  </span>
                  <div className="font-display font-extrabold text-lg sm:text-xl text-[#111827] leading-tight">
                    {pill.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual Showcase: Team Real BMS 2S1P Circuit + Live Scannable QR */}
          <motion.div
            initial={{ opacity: 0.94, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Real Team BMS 2S1P Hardware Card */}
            <div className="tactile-card-teal overflow-hidden bg-[#111827] text-white">
              {/* Crisp Hardware Spec Header Bar (keeps photo 100% unobstructed) */}
              <div className="px-3.5 py-2 bg-[#111827] border-b border-slate-700/80 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-pulse" />
                  <span className="font-mono-tech text-[10px] font-extrabold text-[#2DD4BF] uppercase tracking-wider">
                    NGUYÊN MẪU THỰC TẾ · BMS 2S1P
                  </span>
                </div>
                <span className="font-mono-tech text-[10px] font-bold bg-[#F5B82E] text-[#111827] px-2 py-0.5 rounded-[3px]">
                  SENSORS: OK
                </span>
              </div>

              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="group relative block w-full aspect-[1024/956] max-h-[360px] bg-[#141A24] overflow-hidden cursor-pointer text-left"
                title="Bấm phóng to ảnh mạch thực tế"
              >
                <img
                  src="./media/pbl5-prototype.jpg"
                  alt="Mạch nguyên mẫu BMS 2S1P thực tế của nhóm SmartBMS-AI với ESP32-S3, cảm biến dòng INA219/226, ADS1115 và màn hình OLED"
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 font-mono-tech text-[10px] font-bold bg-[#111827]/90 text-white px-2.5 py-1 rounded border border-white/20 group-hover:bg-[#E85D3F] transition-colors">
                  <Maximize2 className="w-3 h-3" />
                  <span>Phóng to</span>
                </span>
              </button>

              <div className="p-3.5 bg-[#111827] text-white flex items-center justify-between gap-3 border-t border-slate-700/80">
                <div className="space-y-0.5 min-w-0">
                  <div className="font-mono-tech text-[10px] text-[#2DD4BF] font-bold uppercase flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">ESP32-S3 · V1: 3.99V · V2: 4.08V · Vp: 8.07V</span>
                  </div>
                  <div className="text-xs text-slate-300">
                    Mạch đo áp từng cell, dòng sạc/xả &amp; nhiệt độ thực tế của Nhóm 1
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => goToSceneById('vp')}
                  className="shrink-0 px-3 py-1.5 rounded bg-[#0D9488] hover:bg-[#14B8A6] text-xs font-bold text-white cursor-pointer transition-colors"
                >
                  Giải pháp →
                </button>
              </div>
            </div>

            {/* Compact Live QR Audience Card */}
            <div className="tactile-card p-3.5 flex items-center gap-4 bg-white">
              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="p-2 bg-white border-2 border-[#111827] rounded-[5px] hover:scale-105 transition-transform cursor-pointer shrink-0"
                title="Bấm phóng to toàn màn hình cho lớp quét"
              >
                <QRCodeSVG value={publicShareUrl} size={72} level="M" fgColor="#111827" />
              </button>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-extrabold text-[#E85D3F] uppercase">
                  <Zap className="w-3 h-3" />
                  <span>QUÉT ĐỂ XEM TRÊN ĐIỆN THOẠI</span>
                </div>
                <div className="font-display font-bold text-sm text-[#111827] leading-snug">
                  Tự do khám phá 9 khối BMC &amp; mô phỏng tài chính
                </div>
                <div className="font-mono-tech text-[10px] text-slate-500 truncate">
                  {publicShareUrl}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Click-to-Zoom Hardware Lightbox */}
      <AnimatePresence>
        {zoomOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomOpen(false)}
              className="fixed inset-0 bg-[#111827]/88 backdrop-blur-sm"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Ảnh phóng to nguyên mẫu mạch BMS 2S1P"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative z-10 max-w-3xl w-full bg-[#111827] border-2 border-[#2DD4BF] rounded-[8px] shadow-[8px_8px_0px_#0D9488] overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-slate-700 flex items-center justify-between gap-3 text-white">
                <div className="font-mono-tech text-xs font-bold text-[#2DD4BF]">
                  NGUYÊN MẪU THỰC TẾ BMS 2S1P · ESP32-S3-N16R8 + INA219/226 + ADS1115 + OLED
                </div>
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  className="w-8 h-8 rounded bg-white/10 hover:bg-[#E85D3F] text-white flex items-center justify-center cursor-pointer"
                  aria-label="Đóng phóng to ảnh mạch"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-3 bg-[#0B0F17] flex justify-center">
                <img
                  src="./media/pbl5-prototype.jpg"
                  alt="Ảnh phóng to nguyên mẫu mạch BMS 2S1P thực tế của nhóm SmartBMS-AI"
                  className="max-h-[78vh] w-auto object-contain rounded"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
