import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutGrid, X } from 'lucide-react';
import { usePresentation } from '../../context/PresentationContext';
import { BmcGridCanvas } from '../sections/BmcOverviewSection';

export const BmcModal: React.FC = () => {
  const { bmcOpen, setBmcOpen } = usePresentation();

  return (
    <AnimatePresence>
      {bmcOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBmcOpen(false)}
            className="fixed inset-0 bg-[#111827]/75 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative z-10 w-full max-w-6xl max-h-[92vh] bg-[#FAF7F2] border-2 border-[#111827] rounded-[8px] shadow-[8px_8px_0px_#0D9488] flex flex-col overflow-hidden"
          >
            <div className="bg-[#111827] text-white px-5 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <LayoutGrid className="w-5 h-5 text-[#F5B82E]" />
                <div>
                  <h3 className="font-display font-extrabold text-base sm:text-lg text-white">
                    Business Model Canvas · SmartBMS Core 48V–40A
                  </h3>
                  <p className="font-mono-tech text-[10px] text-slate-300">
                    BẤM VÀO BẤT KỲ KHỐI NÀO ĐỂ NHẢY THẲNG TỚI CHƯƠNG TƯƠNG ỨNG · PHÍM ESC ĐỂ ĐÓNG
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBmcOpen(false)}
                className="w-8 h-8 rounded bg-white/10 hover:bg-rose-500 text-white flex items-center justify-center cursor-pointer"
                aria-label="Đóng Sơ đồ BMC"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto">
              <BmcGridCanvas onJump={() => setBmcOpen(false)} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
