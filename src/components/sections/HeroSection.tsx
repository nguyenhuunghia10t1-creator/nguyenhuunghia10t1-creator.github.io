import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Presentation, QrCode, ShieldCheck, Zap } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { siteConfig } from '../../config/site.config';
import { usePresentation } from '../../context/PresentationContext';
import { EvidenceBadge, Eyebrow } from '../ui/Primitives';

const HERO_PILLS = [
  { label: 'Giá sỉ B2B (MOQ 5–10)', value: '850k / bộ', badge: 'EST' },
  { label: 'Hòa vốn tiền mặt', value: '30 bộ / tháng', badge: 'EST' },
  { label: 'SOH Lab LFP @30°C', value: '0,8973 pp', badge: 'LB/TECH' },
  { label: 'Vốn mồi (7 SV)', value: '96,25 triệu', badge: 'EST' },
];

export const HeroSection: React.FC = () => {
  const { setMode, goToSceneById, setQrOpen, openVault, publicShareUrl } = usePresentation();

  return (
    <section id="hero" className="pitch-scene relative bg-[#FAF7F2] pt-8 pb-16 sm:pt-12 sm:pb-20 overflow-hidden">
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
            <span className="hidden sm:inline px-2.5 py-1 rounded bg-[#FEF3C7] text-[#92400E] border border-[#D97706]">
              E3: 0/12 · 48V GATE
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
              lập), <strong>App BLE tiếng Việt</strong> có Nhật ký đen <em>Event Log</em> và{' '}
              <strong>bảo hành tại Đà Nẵng</strong> — giúp xưởng nâng chất lượng pack{' '}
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
                onClick={() => openVault()}
                className="px-4 py-3 text-sm font-bold text-[#0F766E] hover:text-[#111827] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Kho Phản biện (Q)</span>
              </button>
            </div>

            {/* 4 Key Proof Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
              {HERO_PILLS.map((pill) => (
                <div key={pill.label} className="tactile-card p-3 flex flex-col justify-between gap-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono-tech text-[10px] font-bold text-slate-500 uppercase truncate">
                      {pill.label}
                    </span>
                  </div>
                  <div className="font-display font-extrabold text-lg sm:text-xl text-[#111827] leading-tight">
                    {pill.value}
                  </div>
                  <div>
                    <EvidenceBadge code={pill.badge} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual Showcase: Real PBL5 Hardware + Live Scannable QR */}
          <motion.div
            initial={{ opacity: 0.94, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Real PBL5 Hardware Card */}
            <div className="tactile-card-teal overflow-hidden bg-[#111827] text-white">
              <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                <img
                  src="./media/pbl5-prototype.jpg"
                  alt="Nguyên mẫu phần cứng PBL5 AI-BMS thực tế"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className="font-mono-tech text-[10px] font-extrabold bg-[#111827]/90 text-[#2DD4BF] border border-[#2DD4BF] px-2 py-0.5 rounded">
                    PBL5 LAB BASELINE · 1S1P
                  </span>
                  <span className="font-mono-tech text-[10px] font-extrabold bg-[#E85D3F] text-white px-2 py-0.5 rounded">
                    48V–40A: CHƯA NGHIỆM THU
                  </span>
                </div>
                <div className="absolute bottom-2.5 right-2.5 font-mono-tech text-[10px] bg-[#111827]/85 text-[#F5B82E] px-2 py-1 rounded border border-white/15">
                  V:3.81V · I:−173mA · T:29.0°C
                </div>
              </div>

              <div className="p-4 bg-[#111827] text-white flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="font-mono-tech text-[10px] text-[#2DD4BF] font-bold uppercase flex items-center gap-1">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>TI BQ76952 + ESP32-S3 · 85×60×14 mm</span>
                  </div>
                  <div className="text-xs text-slate-200">
                    Kế thừa lõi đo &amp; RF SOH PBL5 · Cắt bảo vệ phần cứng độc lập 100%
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => goToSceneById('vp')}
                  className="shrink-0 px-3 py-1.5 rounded bg-[#0D9488] hover:bg-[#14B8A6] text-xs font-bold text-white cursor-pointer transition-colors"
                >
                  Soi mạch →
                </button>
              </div>
            </div>

            {/* Compact Live QR Audience Card */}
            <div className="tactile-card p-4 flex items-center gap-4 bg-white">
              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="p-2 bg-white border-2 border-[#111827] rounded-[5px] hover:scale-105 transition-transform cursor-pointer shrink-0"
                title="Bấm phóng to toàn màn hình cho lớp quét"
              >
                <QRCodeSVG value={publicShareUrl} size={76} level="M" fgColor="#111827" />
              </button>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-extrabold text-[#E85D3F] uppercase">
                  <Zap className="w-3 h-3" />
                  <span>QUÉT ĐỂ XEM TRÊN ĐIỆN THOẠI</span>
                </div>
                <div className="font-display font-bold text-sm text-[#111827] leading-snug">
                  Tự kéo máy tính hòa vốn &amp; mở 16 câu phản biện
                </div>
                <div className="font-mono-tech text-[10px] text-slate-500 truncate">
                  {publicShareUrl}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
