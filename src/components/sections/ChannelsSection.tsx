import React, { useState } from 'react';
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  Handshake,
  MapPin,
  Package,
  TrendingUp,
} from 'lucide-react';
import { Eyebrow } from '../ui/Primitives';

const CH_STAGES = [
  {
    idx: 0,
    num: '01',
    tag: 'GIAI ĐOẠN 1',
    title: '1. Tiếp cận tận xưởng & Trình diễn an toàn (Đà Nẵng)',
    icon: MapPin,
    headerBg: '#111827',
    headerText: '#F5B82E',
    shadowColor: '#111827',
    highlightStat: '30 cơ sở → 12 xưởng CS1',
    highlightSub: 'Pack 5,5–9,0 tr · Mã OrgID',
    bullets: [
      <>
        Khảo sát trực tiếp <strong>30 cơ sở → 12 xưởng CS1</strong> đóng pack 5,5–9,0 tr (mã{' '}
        <strong className="text-[#0F766E]">OrgID</strong>).
      </>,
      <>
        <strong className="text-[#E85D3F]">Không bán lẻ Shopee/Lazada.</strong> Chỉ demo vỏ mẫu
        &amp; Replay khi chưa qua thử 48V.
      </>,
    ],
  },
  {
    idx: 1,
    num: '02',
    tag: 'GIAI ĐOẠN 2',
    title: '2. Chốt đơn sỉ (850k/bộ) & Đồng hành bàn giao',
    icon: Handshake,
    headerBg: '#0D9488',
    headerText: '#FFFFFF',
    shadowColor: '#0D9488',
    highlightStat: '850k/bộ · OTD ≥ 98%',
    highlightSub: 'MOQ 5–10 bộ · Cọc 50% / 50%',
    bullets: [
      <>
        <strong>Lô mẫu 990k</strong> (khấu trừ vào đơn sỉ) →{' '}
        <strong>MOQ 5–10 bộ · Cọc 50% / 50% bàn giao.</strong>
      </>,
      <>
        <strong>QC tải giả 100%</strong> · Kỹ sư lắp pack đầu (30–45p) · Giao đúng hẹn{' '}
        <strong className="text-[#0F766E]">OTD ≥ 98%</strong>.
      </>,
    ],
  },
  {
    idx: 2,
    num: '03',
    tag: 'GIAI ĐOẠN 3',
    title: '3. Lộ trình mở rộng Miền Trung & Kinh tế kênh [EST]',
    icon: TrendingUp,
    headerBg: '#E85D3F',
    headerText: '#FFFFFF',
    shadowColor: '#E85D3F',
    highlightStat: '240 → 660 bộ/năm',
    highlightSub: 'CAC 4,40 | 6,68 tr · ~185g',
    bullets: [
      <>
        <strong>240 → 420 → 540 → 660 bộ/năm</strong> (3 → 8 xưởng) · Y3+ mở{' '}
        <strong className="text-[#0F766E]">20–30% đối tác</strong> (CK 5–8%).
      </>,
      <>
        <strong>CAC: 4,40 tr</strong> (field) | <strong>6,68 tr</strong> (đủ B2B) · Hộp mạch{' '}
        <strong>~185g</strong> (không cell, miễn Class 9).
      </>,
    ],
  },
];

const RAMP_MINI = [
  { y: 'Y1', val: 240, pct: 36 },
  { y: 'Y2', val: 420, pct: 64 },
  { y: 'Y3', val: 540, pct: 82 },
  { y: 'Y4', val: 660, pct: 100 },
];

export const ChannelsSection: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(0);

  return (
    <section id="ch" className="pitch-scene bg-[#FAF7F2] bg-tech-grid-light py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Row: Eyebrow + Title + Hard Boundary Pill */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl space-y-1.5">
            <Eyebrow text="KHỐI 3 · CHANNELS · NGUYỄN TRƯỜNG THỊNH" accent="teal" />
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#111827] leading-tight">
              Hành trình Kênh trực tiếp &amp;{' '}
              <span className="amber-highlight">Mở rộng 4 năm</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 bg-[#FEF2F2] text-[#DC2626] border-2 border-[#111827] px-3.5 py-2 rounded-[5px] font-mono-tech text-xs font-extrabold shadow-[3px_3px_0px_#E85D3F]">
            <Ban className="w-4 h-4 shrink-0" />
            <span>KHÔNG BÁN LẺ SHOPEE / LAZADA</span>
          </div>
        </div>

        {/* 3 Stepped NowaPlanet Journey Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {CH_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = activeStage === idx;
            return (
              <div
                key={stage.num}
                onMouseEnter={() => setActiveStage(idx)}
                onClick={() => setActiveStage(idx)}
                style={{
                  boxShadow: isActive ? `6px 6px 0px ${stage.shadowColor}` : '4px 4px 0px #111827',
                }}
                className={`relative bg-white border-2 border-[#111827] rounded-[8px] flex flex-col justify-between transition-all cursor-pointer ${
                  isActive ? '-translate-x-0.5 -translate-y-0.5' : ''
                }`}
              >
                {/* Connector Arrow between cards on desktop */}
                {idx < CH_STAGES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-[#F5B82E] text-[#111827] border-2 border-[#111827] items-center justify-center shadow-[2px_2px_0px_#111827]"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                )}

                <div>
                  {/* Colored Tactile Card Header */}
                  <div
                    className="px-5 py-3.5 rounded-t-[6px] border-b-2 border-[#111827] flex items-center justify-between gap-2"
                    style={{ backgroundColor: stage.headerBg, color: stage.headerText }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-[4px] bg-white/15 border border-current/30 flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-mono-tech text-xs font-extrabold tracking-wider">
                        {stage.tag}
                      </span>
                    </div>
                    <span className="font-mono-tech text-xs font-extrabold opacity-80">
                      #{stage.num}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-4">
                    <h3 className="font-display font-extrabold text-lg text-[#111827] leading-snug">
                      {stage.title}
                    </h3>

                    <ul className="space-y-3">
                      {stage.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Visual Metric Strip (Strict numbers from Thịnh's slide) */}
                <div className="px-5 pb-5 pt-2">
                  {idx === 2 ? (
                    <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[6px] p-3 space-y-2.5">
                      <div className="grid grid-cols-4 gap-2 items-end h-14">
                        {RAMP_MINI.map((bar) => (
                          <div key={bar.y} className="flex flex-col items-center gap-1 h-full justify-end">
                            <span className="font-mono-tech text-[10px] font-extrabold text-[#111827]">
                              {bar.val}
                            </span>
                            <div
                              className="w-full rounded-t-[3px] border border-[#111827]"
                              style={{
                                height: `${Math.max(22, Math.round(bar.pct * 0.34))}px`,
                                backgroundColor: bar.y === 'Y4' ? '#E85D3F' : '#0D9488',
                              }}
                            />
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-mono-tech font-bold text-slate-700 pt-1 border-t border-dashed border-slate-300">
                        <span className="inline-flex items-center gap-1">
                          <Package className="w-3.5 h-3.5 text-[#E85D3F]" />
                          ~185g · Miễn Class 9
                        </span>
                        <span className="text-[#0F766E]">3 → 8 xưởng</span>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[6px] px-3.5 py-2.5 flex items-center justify-between gap-2">
                      <span className="font-display font-extrabold text-sm text-[#111827]">
                        {stage.highlightStat}
                      </span>
                      <span className="font-mono-tech text-[11px] font-bold text-[#0F766E]">
                        {stage.highlightSub}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
