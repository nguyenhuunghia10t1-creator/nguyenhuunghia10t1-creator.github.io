import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, QrCode, Smartphone, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { siteConfig } from '../../config/site.config';
import { usePresentation } from '../../context/PresentationContext';

export const QrSplashModal: React.FC = () => {
  const { qrOpen, setQrOpen, publicShareUrl } = usePresentation();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicShareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback silently ignored
    }
  };

  return (
    <AnimatePresence>
      {qrOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQrOpen(false)}
            className="fixed inset-0 bg-[#111827]/88 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mã QR truy cập bài thuyết trình"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            className="relative z-10 w-full max-w-lg bg-[#FAF7F2] border-2 border-[#111827] rounded-[8px] shadow-[8px_8px_0px_#E85D3F] p-6 sm:p-8 text-center"
          >
            <button
              type="button"
              onClick={() => setQrOpen(false)}
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded bg-[#111827] text-white hover:bg-[#E85D3F] flex items-center justify-center cursor-pointer"
              aria-label="Đóng màn hình QR"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-extrabold bg-[#F5B82E] text-[#111827] px-3 py-1 rounded border-2 border-[#111827] mb-3">
              <QrCode className="w-3.5 h-3.5" />
              <span>QUÉT ĐỂ TRẢI NGHIỆM TRÊN ĐIỆN THOẠI</span>
            </div>

            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#111827] mb-1">
              {siteConfig.projectName} · {siteConfig.classGroup}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mb-6">
              Tự do khám phá 9 khối Business Model Canvas, xem ảnh mạch BMS 2S1P thực tế &amp; thử
              mô phỏng tài chính trực tiếp trên điện thoại.
            </p>

            <div className="inline-block bg-white p-5 rounded-[8px] border-2 border-[#111827] shadow-[5px_5px_0px_#0D9488] mb-5">
              <QRCodeSVG value={publicShareUrl} size={240} level="M" fgColor="#111827" />
            </div>

            <div className="flex items-center justify-center gap-2 bg-white border-2 border-[#111827] rounded-[5px] px-3 py-2 mb-4">
              <Smartphone className="w-4 h-4 text-[#0D9488] shrink-0" />
              <span className="font-mono-tech text-xs sm:text-sm font-bold text-[#111827] truncate">
                {publicShareUrl}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="ml-auto px-2 py-1 rounded bg-[#FAF7F2] border border-slate-300 hover:border-[#111827] text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#0D9488]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Đã chép' : 'Chép'}</span>
              </button>
            </div>

            <div className="font-mono-tech text-[11px] text-slate-500">
              Bấm <strong className="text-[#111827]">Esc</strong> hoặc <strong className="text-[#111827]">R</strong> để quay lại bài thuyết trình
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
