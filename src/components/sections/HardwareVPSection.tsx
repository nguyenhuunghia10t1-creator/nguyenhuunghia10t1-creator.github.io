import React, { useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  ClipboardList,
  Headphones,
  Settings,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { Eyebrow } from '../ui/Primitives';

const VP_ITEMS = [
  {
    idx: 0,
    code: '01',
    problemIcon: Settings,
    pillarIcon: Settings,
    problem: 'Cấu hình phức tạp',
    solution: 'App tiếng Việt, cấu hình chuẩn',
    pillarTitle: 'Tích hợp thuận tiện',
    pillarEn: 'Convenience / Usability',
    pillarDesc: 'Đơn giản hóa việc cấu hình và lắp đặt pin cho kỹ thuật viên.',
    accent: '#0D9488',
    accentSoft: '#CCFBF1',
    accentText: '#0F766E',
  },
  {
    idx: 1,
    code: '02',
    problemIcon: BatteryCharging,
    pillarIcon: BatteryCharging,
    problem: 'Khó đánh giá tình trạng pin',
    solution: 'Ước lượng SOC/SOH thông minh',
    pillarTitle: 'Chủ động quản lý pin',
    pillarEn: 'Performance',
    pillarDesc:
      'Cung cấp thông tin trạng thái sạc và mức suy giảm dung lượng, hỗ trợ quyết định bảo trì.',
    accent: '#D97706',
    accentSoft: '#FEF3C7',
    accentText: '#B45309',
  },
  {
    idx: 2,
    code: '03',
    problemIcon: ClipboardList,
    pillarIcon: ShieldCheck,
    problem: 'Thiếu căn cứ xử lý bảo hành',
    solution: 'Nhật ký sự kiện Event Log',
    pillarTitle: 'Giảm thiểu rủi ro',
    pillarEn: 'Risk Reduction',
    pillarDesc: 'Bảo vệ pin độc lập với AI và cung cấp dữ liệu hỗ trợ xử lý bảo hành.',
    accent: '#E85D3F',
    accentSoft: '#FFEDD5',
    accentText: '#C2410C',
  },
  {
    idx: 3,
    code: '04',
    problemIcon: Headphones,
    pillarIcon: Wallet,
    problem: 'Khó tiếp cận hỗ trợ kỹ thuật',
    solution: 'Hỗ trợ kỹ thuật tại địa phương',
    pillarTitle: 'Tối ưu chi phí',
    pillarEn: 'Cost Reduction',
    pillarDesc: 'Hướng đến giảm công chẩn đoán và hạn chế sửa chữa, thay thế thiếu căn cứ.',
    accent: '#111827',
    accentSoft: '#E2E8F0',
    accentText: '#111827',
  },
];

export const HardwareVPSection: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);
  const activeIdx = hoveredIdx ?? pinnedIdx;

  return (
    <section id="vp" className="pitch-scene bg-[#E8F3EC] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <Eyebrow text="KHỐI 2 · VALUE PROPOSITIONS · LÊ THANH LÂM" accent="coral" />
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#111827] leading-tight">
              Value Propositions —{' '}
              <span className="amber-highlight">Giải quyết đúng nỗi đau xưởng pin</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-extrabold bg-[#111827] text-[#F5B82E] border-2 border-[#111827] px-3.5 py-1.5 rounded-[5px] shadow-[3px_3px_0px_#0D9488]">
            <span>LÊ THANH LÂM · 4 GIẢI PHÁP &amp; 4 TRỤ CỘT GIÁ TRỊ</span>
          </div>
        </div>

        {/* PART 1: Customer Problems -> SmartBMS-AI Solution (Interactive Tactile Bridge) */}
        <div className="tactile-card bg-[#FAF7F2] p-5 sm:p-7 space-y-4">
          {/* Column Labels */}
          <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center pb-2 border-b-2 border-dashed border-slate-300">
            <div className="md:col-span-5 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[#E85D3F]" />
              <span className="font-display font-extrabold text-sm sm:text-base text-[#111827] uppercase tracking-wide">
                Customer Problems
              </span>
            </div>
            <div className="hidden md:flex md:col-span-1 justify-center">
              <span className="font-mono-tech text-[10px] font-bold text-slate-400">MAP</span>
            </div>
            <div className="md:col-span-5 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[#0D9488]" />
              <span className="font-display font-extrabold text-sm sm:text-base text-[#0F766E] uppercase tracking-wide">
                SmartBMS-AI Solution
              </span>
            </div>
          </div>

          {/* 4 Paired Rows */}
          <div className="space-y-3">
            {VP_ITEMS.map((item) => {
              const ProblemIcon = item.problemIcon;
              const isActive = activeIdx === item.idx;
              return (
                <div
                  key={item.code}
                  onMouseEnter={() => setHoveredIdx(item.idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => setPinnedIdx((prev) => (prev === item.idx ? null : item.idx))}
                  className="grid grid-cols-1 md:grid-cols-11 gap-2.5 md:gap-3 items-center cursor-pointer group"
                >
                  {/* Problem Pill */}
                  <div
                    className={`md:col-span-5 rounded-[6px] border-2 border-[#111827] px-4 py-3.5 flex items-center gap-3 transition-all ${
                      isActive
                        ? 'bg-[#FFF7ED] -translate-x-0.5 -translate-y-0.5 shadow-[4px_4px_0px_#E85D3F]'
                        : 'bg-white shadow-[2px_2px_0px_#111827] group-hover:bg-[#FFFBF2]'
                    }`}
                  >
                    <span className="w-9 h-9 rounded-[5px] bg-[#FAF7F2] border-2 border-[#111827] flex items-center justify-center shrink-0 text-[#E85D3F]">
                      <ProblemIcon className="w-4 h-4" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className="font-display font-bold text-sm sm:text-base text-[#111827]">
                        {item.problem}
                      </span>
                    </div>
                    <span className="font-mono-tech text-[10px] font-extrabold text-slate-400 shrink-0">
                      P{item.code}
                    </span>
                  </div>

                  {/* Center Connector Arrow */}
                  <div className="md:col-span-1 flex justify-center py-0.5 md:py-0">
                    <span
                      className={`w-9 h-9 rounded-full border-2 border-[#111827] flex items-center justify-center transition-all ${
                        isActive
                          ? 'bg-[#E85D3F] text-white scale-110 shadow-[2px_2px_0px_#111827]'
                          : 'bg-[#F5B82E] text-[#111827]'
                      }`}
                    >
                      <ArrowRight className="w-4 h-4 rotate-90 md:rotate-0" />
                    </span>
                  </div>

                  {/* Solution Pill */}
                  <div
                    className={`md:col-span-5 rounded-[6px] border-2 border-[#111827] px-4 py-3.5 flex items-center justify-between gap-3 transition-all ${
                      isActive
                        ? 'bg-[#111827] text-white -translate-x-0.5 -translate-y-0.5 shadow-[4px_4px_0px_#0D9488]'
                        : 'bg-[#E8F3EC] text-[#111827] shadow-[2px_2px_0px_#0D9488]'
                    }`}
                  >
                    <span className="font-display font-extrabold text-sm sm:text-base leading-snug">
                      {item.solution}
                    </span>
                    <span
                      className={`font-mono-tech text-[10px] font-extrabold px-2 py-0.5 rounded shrink-0 ${
                        isActive
                          ? 'bg-[#2DD4BF] text-[#111827]'
                          : 'bg-white text-[#0F766E] border border-[#0D9488]/40'
                      }`}
                    >
                      S{item.code}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* PART 2: 4 Core Value Proposition Cards (2x2 Bento) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {VP_ITEMS.map((item) => {
            const PillarIcon = item.pillarIcon;
            const isActive = activeIdx === item.idx;
            return (
              <div
                key={item.pillarTitle}
                onMouseEnter={() => setHoveredIdx(item.idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setPinnedIdx((prev) => (prev === item.idx ? null : item.idx))}
                className={`relative rounded-[7px] border-2 border-[#111827] bg-white p-5 sm:p-6 transition-all cursor-pointer overflow-hidden ${
                  isActive
                    ? '-translate-x-0.5 -translate-y-0.5 shadow-[6px_6px_0px_#0D9488]'
                    : 'shadow-[4px_4px_0px_#111827] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#0D9488]'
                }`}
              >
                {/* Signature Top Accent Bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1.5"
                  style={{ backgroundColor: item.accent }}
                />

                <div className="flex items-start justify-between gap-3 pt-1">
                  <div className="flex items-start gap-3.5">
                    <span
                      className="w-11 h-11 rounded-[6px] border-2 border-[#111827] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#111827]"
                      style={{ backgroundColor: item.accentSoft, color: item.accentText }}
                    >
                      <PillarIcon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#111827] leading-snug">
                        {item.pillarTitle}
                      </h3>
                      <div
                        className="font-mono-tech text-xs font-bold mt-0.5"
                        style={{ color: item.accentText }}
                      >
                        {item.pillarEn}
                      </div>
                    </div>
                  </div>

                  <span className="font-mono-tech text-xs font-extrabold px-2 py-0.5 rounded bg-[#FAF7F2] border border-slate-300 text-slate-600 shrink-0">
                    {item.code}
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed mt-4 pt-3 border-t border-dashed border-slate-200">
                  {item.pillarDesc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
