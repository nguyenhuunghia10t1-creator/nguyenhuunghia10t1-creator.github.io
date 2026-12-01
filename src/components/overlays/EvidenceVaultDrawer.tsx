import React, { useEffect, useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, BookOpen, CheckCircle2, Search, ShieldCheck, X } from 'lucide-react';
import {
  contradictionLog,
  evidenceBadges,
  evidenceLedger,
  qaBank,
} from '../../lib/contentLoader';
import { usePresentation } from '../../context/PresentationContext';

const QUICK_CHIPS = ['850k', 'JBD', '36 tổ chức', 'BOM', '96,25 triệu', '48V', 'PA2', 'QCVN', '0/12'];

export const EvidenceVaultDrawer: React.FC = () => {
  const { vaultOpen, closeVault, vaultTab, setVaultTab, vaultQuery, setVaultQuery } =
    usePresentation();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (vaultOpen) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(t);
    }
  }, [vaultOpen]);

  const q = vaultQuery.trim().toLowerCase();

  const filteredQa = useMemo(() => {
    if (!q) return qaBank;
    return qaBank.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.shortAnswer.toLowerCase().includes(q) ||
        item.block.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q)) ||
        item.evidence.some((e) => e.toLowerCase().includes(q))
    );
  }, [q]);

  const filteredLedger = useMemo(() => {
    if (!q) return evidenceLedger;
    return evidenceLedger.filter(
      (item) =>
        item.id.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.implication.toLowerCase().includes(q)
    );
  }, [q]);

  return (
    <AnimatePresence>
      {vaultOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeVault}
            className="fixed inset-0 bg-[#111827]/70 backdrop-blur-xs"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Kho Minh chứng và Phản biện"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="relative z-10 w-full max-w-2xl bg-[#FAF7F2] h-full border-l-2 border-[#111827] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="bg-[#111827] text-white px-5 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#2DD4BF]" />
                <div>
                  <h3 className="font-display font-extrabold text-base sm:text-lg leading-tight text-white">
                    Kho Minh chứng &amp; Phản biện tức thì
                  </h3>
                  <p className="font-mono-tech text-[10px] text-slate-300">
                    16 CÂU PHẢN BIỆN 9 KHỐI · SỔ E01–E10 · HỢP NHẤT XUNG ĐỘT (ESC ĐỂ ĐÓNG)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeVault}
                className="w-8 h-8 rounded bg-white/10 hover:bg-rose-500 text-white flex items-center justify-center cursor-pointer"
                aria-label="Đóng Kho phản biện"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search + Quick Chips + Tabs */}
            <div className="p-4 bg-white border-b-2 border-[#111827] space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  ref={inputRef}
                  type="text"
                  value={vaultQuery}
                  onChange={(e) => setVaultQuery(e.target.value)}
                  placeholder="Gõ từ khóa giảng viên hỏi (vd: JBD, 850k, BOM, 96,25 triệu, QCVN, PA2...)"
                  className="w-full pl-9 pr-16 py-2.5 text-sm bg-[#FAF7F2] border-2 border-[#111827] rounded-[5px] focus:outline-none focus:border-[#0D9488]"
                />
                {vaultQuery && (
                  <button
                    type="button"
                    onClick={() => setVaultQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-mono-tech font-bold text-[#E85D3F] cursor-pointer"
                  >
                    Xóa
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setVaultQuery(chip)}
                    className="font-mono-tech text-[10px] font-bold px-2 py-0.5 rounded bg-[#FAF7F2] border border-slate-300 hover:border-[#111827] hover:bg-[#F5B82E]/30 cursor-pointer"
                  >
                    #{chip}
                  </button>
                ))}
              </div>

              <div className="flex gap-2 pt-1">
                {[
                  { id: 'qa', label: `Phản biện Q&A (${filteredQa.length})` },
                  { id: 'ledger', label: `Sổ Minh chứng (${filteredLedger.length})` },
                  { id: 'audit', label: 'Nhãn & Hợp nhất số' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setVaultTab(t.id as 'qa' | 'ledger' | 'audit')}
                    className={`px-3 py-1.5 rounded-[4px] text-xs font-bold border-2 cursor-pointer transition-colors ${
                      vaultTab === t.id
                        ? 'bg-[#111827] text-[#F5B82E] border-[#111827]'
                        : 'bg-[#FAF7F2] text-slate-700 border-slate-300 hover:border-[#111827]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {vaultTab === 'qa' && (
                <>
                  {filteredQa.length === 0 ? (
                    <div className="text-center py-10 text-sm text-slate-500">
                      Không tìm thấy câu hỏi khớp từ khóa “{vaultQuery}”. Thử chuyển sang tab{' '}
                      <strong>Sổ L01–L43</strong> hoặc xóa từ khóa.
                    </div>
                  ) : (
                    filteredQa.map((item) => (
                      <div key={item.id} className="tactile-card p-4 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-tech text-[10px] font-extrabold bg-[#E85D3F] text-white px-2 py-0.5 rounded">
                            {item.id} · KHỐI {item.block}
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {item.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="font-mono-tech text-[10px] text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <h4 className="font-display font-extrabold text-sm sm:text-base text-[#111827]">
                          {item.question}
                        </h4>

                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-[#FAF7F2] p-3 rounded border border-slate-200">
                          {item.shortAnswer}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {item.evidence.map((ev) => (
                            <span
                              key={ev}
                              className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-bold bg-[#CCFBF1] text-[#0F766E] px-2 py-0.5 rounded border border-[#0D9488]/40"
                            >
                              <BookOpen className="w-3 h-3" />
                              {ev}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-start gap-2 text-xs bg-[#FEF3C7] text-[#92400E] p-2.5 rounded border border-[#F59E0B]/40">
                          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>
                            <strong>Ranh giới trả lời:</strong> {item.guardrail}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </>
              )}

              {vaultTab === 'ledger' && (
                <div className="space-y-2.5">
                  {filteredLedger.map((entry) => (
                    <div key={entry.id} className="tactile-card p-3.5 text-xs space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech font-extrabold text-[#FAF7F2] bg-[#111827] px-2 py-0.5 rounded">
                          {entry.id}
                        </span>
                        <span className="font-mono-tech text-[10px] font-bold uppercase text-[#0F766E]">
                          {entry.category}
                        </span>
                      </div>
                      <p className="font-semibold text-[#111827] leading-snug">{entry.summary}</p>
                      <p className="text-slate-600">
                        <strong className="text-[#E85D3F]">Hàm ý BMC:</strong> {entry.implication}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {vaultTab === 'audit' && (
                <div className="space-y-5">
                  <div>
                    <h4 className="font-display font-extrabold text-sm text-[#111827] mb-2.5">
                      1. Hệ thống 6 nhãn minh bạch xuyên suốt báo cáo &amp; website
                    </h4>
                    <div className="space-y-2">
                      {evidenceBadges.map((b) => (
                        <div
                          key={b.code}
                          className="bg-white border-2 border-[#111827] rounded-[5px] p-3 flex items-start gap-3 text-xs"
                        >
                          <span
                            className="font-mono-tech font-extrabold text-white px-2 py-0.5 rounded shrink-0"
                            style={{ backgroundColor: b.color }}
                          >
                            [{b.code}]
                          </span>
                          <div>
                            <div className="font-bold text-[#111827] mb-0.5">{b.label}</div>
                            <div className="text-slate-600 leading-relaxed">{b.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-display font-extrabold text-sm text-[#111827] mb-2.5">
                      2. Nhật ký Hợp nhất Số liệu &amp; Xử lý Xung đột Giữa Các Khối
                    </h4>
                    <div className="space-y-2.5">
                      {contradictionLog.map((c, idx) => (
                        <div key={idx} className="tactile-card p-3.5 text-xs space-y-1.5">
                          <div className="text-rose-700 font-bold line-through decoration-rose-400">
                            Cũ: {c.old}
                          </div>
                          <div className="text-slate-600">
                            <strong>Vấn đề:</strong> {c.issue}
                          </div>
                          <div className="flex items-start gap-1.5 text-[#0F766E] bg-[#E8F3EC] p-2 rounded">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                            <span>
                              <strong>Phương án hợp nhất chuẩn:</strong> {c.fix}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
