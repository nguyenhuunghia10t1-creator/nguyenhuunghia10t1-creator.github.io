import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { siteConfig } from '../../config/site.config';

export const HeroSection: React.FC = () => {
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
      className="pitch-scene relative bg-[#FAF7F2] bg-tech-grid-light min-h-[calc(100vh-66px)] flex flex-col justify-center py-8 sm:py-12 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Minimal Academic Context Strip */}
        <div className="flex items-center gap-3 pb-5 mb-8 sm:mb-10 border-b border-dashed border-slate-300">
          <img
            src="./media/logo-dut.jpg"
            alt="Logo ĐH Bách khoa ĐHĐN"
            className="w-9 h-9 rounded object-cover border border-[#111827] bg-white shrink-0"
          />
          <img
            src="./media/logo-pfiev.png"
            alt="Logo PFIEV"
            className="h-8 w-auto object-contain shrink-0"
          />
          <div className="text-xs leading-tight">
            <div className="font-bold text-[#111827]">{siteConfig.university}</div>
            <div className="text-slate-600">
              {siteConfig.course} · <strong>{siteConfig.classGroup}</strong> · GVHD:{' '}
              {siteConfig.instructor}
            </div>
          </div>
        </div>

        {/* Main 12-Col Minimalist Startup Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy — Clean, Spacious, Presentation-First */}
          <motion.div
            initial={{ opacity: 0.92, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="lg:col-span-6 space-y-6"
          >
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[46px] xl:text-[50px] text-[#111827] leading-[1.12] tracking-tight">
              SmartBMS-AI –{' '}
              <span className="amber-highlight">Mạch BMS thông minh</span> cho xưởng đóng pin xe
              điện
            </h1>

            <div className="w-16 h-1.5 rounded-full bg-[#0D9488]" aria-hidden="true" />

            <p className="text-base sm:text-lg text-slate-700 leading-[1.78] max-w-xl">
              SmartBMS-AI là giải pháp quản lý pin thông minh, kết hợp công nghệ BMS và trí tuệ nhân
              tạo (AI) nhằm giám sát trạng thái từng cell, theo dõi các thông số vận hành và trực
              quan hóa dữ liệu hệ thống. Thông qua sự kết hợp giữa phần cứng, phần mềm và khả năng
              phân tích dữ liệu, giải pháp hướng đến một phương thức quản lý pin an toàn, thông minh
              và hiện đại.
            </p>
          </motion.div>

          {/* Right Visual Centerpiece — Prominent Real Hardware Photo */}
          <motion.div
            initial={{ opacity: 0.94, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.04 }}
            className="lg:col-span-6"
          >
            <div className="rounded-[10px] border-2 border-[#111827] bg-white shadow-[8px_8px_0px_#0D9488] overflow-hidden">
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="group relative block w-full aspect-[1024/956] max-h-[540px] bg-[#141A24] overflow-hidden cursor-pointer text-left"
                title="Bấm phóng to ảnh mạch thực tế"
              >
                <img
                  src="./media/pbl5-prototype.jpg"
                  alt="Mạch nguyên mẫu phần cứng thực tế của dự án SmartBMS-AI"
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.025]"
                />
                <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-bold bg-[#111827]/85 text-white px-3 py-1.5 rounded-[5px] border border-white/20 opacity-90 group-hover:opacity-100 group-hover:bg-[#E85D3F] transition-all">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Phóng to</span>
                </span>
              </button>

              <div className="px-4 py-3 bg-[#FAF7F2] border-t-2 border-[#111827] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0D9488] shrink-0" />
                  <span className="font-display font-bold text-xs sm:text-sm text-[#111827]">
                    Nguyên mẫu phần cứng thực tế · SmartBMS-AI
                  </span>
                </div>
                <span className="font-mono-tech text-[11px] font-bold text-slate-500">
                  Nhóm 1 · 22PFIEV2
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Minimal Click-to-Zoom Hardware Lightbox */}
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
              aria-label="Ảnh phóng to nguyên mẫu phần cứng SmartBMS-AI"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative z-10 max-w-3xl w-full bg-[#111827] border-2 border-[#2DD4BF] rounded-[8px] shadow-[8px_8px_0px_#0D9488] overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-slate-700 flex items-center justify-between gap-3 text-white">
                <div className="font-display font-bold text-sm text-white">
                  Nguyên mẫu phần cứng thực tế · SmartBMS-AI
                </div>
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  className="w-8 h-8 rounded bg-white/10 hover:bg-[#E85D3F] text-white flex items-center justify-center cursor-pointer"
                  aria-label="Đóng ảnh phóng to"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-3 bg-[#0B0F17] flex justify-center">
                <img
                  src="./media/pbl5-prototype.jpg"
                  alt="Ảnh phóng to nguyên mẫu phần cứng SmartBMS-AI"
                  className="max-h-[80vh] w-auto object-contain rounded"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
