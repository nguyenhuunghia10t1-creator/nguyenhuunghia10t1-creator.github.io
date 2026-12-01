import React, { useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  LineChart,
  Receipt,
  Scale,
  Tag,
  Users,
} from 'lucide-react';
import { Eyebrow } from '../ui/Primitives';

const SLIDES = [
  {
    id: 0,
    badge: 'R$ · 1/2',
    label: 'Nguồn thu, Định giá & Năm 1',
    tag: 'KHỐI 5 · PHẦN 1/2',
  },
  {
    id: 1,
    badge: 'R$ · 2/2',
    label: 'Mô phỏng 4 năm, Hòa vốn & Thuế',
    tag: 'KHỐI 5 · PHẦN 2/2',
  },
];

const BENCHMARK_ROWS = [
  { model: 'DALY Hardware 13S 40A', price: '327.000', segment: 'Bảo vệ cơ bản', tone: 'plain' as const },
  { model: 'JBD SP14S004 BT 40A', price: '~420.000', segment: 'App cơ bản', tone: 'amber' as const },
  { model: 'DALY Balance / JK 40A', price: '697k–850k', segment: 'Cân bằng chủ động', tone: 'plain' as const },
  { model: 'DALY Smart 13S 40A', price: '972.000', segment: 'Smart BMS cùng dải', tone: 'plain' as const },
  { model: 'SmartBMS-AI + App', price: '900.000', segment: 'Giá sỉ B2B [EST]', tone: 'hero' as const },
];

const Y1_QUARTERS = [
  { label: 'Quý 1', q: 60, r: 54.0, c: 93.12, kq: -39.12 },
  { label: 'Quý 2', q: 80, r: 72.0, c: 102.06, kq: -30.06 },
  { label: 'Quý 3', q: 110, r: 99.0, c: 115.47, kq: -16.47 },
  { label: 'Quý 4', q: 120, r: 108.0, c: 119.94, kq: -11.94 },
];

const SIM_16Q = [
  // Năm 1: 370 bộ · R 333,00 tr · VH −97,59 tr
  { label: 'N1-Q1', r: 54.0, kq: -39.12 },
  { label: 'N1-Q2', r: 72.0, kq: -30.06 },
  { label: 'N1-Q3', r: 99.0, kq: -16.47 },
  { label: 'N1-Q4', r: 108.0, kq: -11.94 },
  // Năm 2 (+18%): 437 bộ · R 393,30 tr · VH −67,24 tr
  { label: 'N2-Q1', r: 86.4, kq: -22.81 },
  { label: 'N2-Q2', r: 94.5, kq: -18.74 },
  { label: 'N2-Q3', r: 102.6, kq: -14.66 },
  { label: 'N2-Q4', r: 109.8, kq: -11.03 },
  // Năm 3 (+18%): 515 bộ · R 463,50 tr · VH −31,91 tr
  { label: 'N3-Q1', r: 101.7, kq: -15.11 },
  { label: 'N3-Q2', r: 111.6, kq: -10.13 },
  { label: 'N3-Q3', r: 120.6, kq: -5.6 },
  { label: 'N3-Q4', r: 129.6, kq: -1.07 },
  // Năm 4 (+18%) · HÒA VỐN: 608 bộ · R 547,20 tr · VH +10,22 tr
  { label: 'N4-Q1', r: 120.6, kq: -5.6 },
  { label: 'N4-Q2', r: 131.4, kq: -0.16 },
  { label: 'N4-Q3', r: 142.2, kq: 5.27 },
  { label: 'N4-Q4', r: 153.0, kq: 10.71 },
];

const YEAR_SUMMARY = [
  { title: 'NĂM 1', stats: '370 bộ · R 333,00 tr', vh: 'VH −97,59 tr', positive: false },
  { title: 'NĂM 2 (+18%)', stats: '437 bộ · R 393,30 tr', vh: 'VH −67,24 tr', positive: false },
  { title: 'NĂM 3 (+18%)', stats: '515 bộ · R 463,50 tr', vh: 'VH −31,91 tr', positive: false },
  { title: 'NĂM 4 (+18%) · HÒA VỐN', stats: '608 bộ · R 547,20 tr', vh: 'VH +10,22 tr', positive: true },
];

const SEED_ROWS = [
  { item: 'Đầu tư ban đầu', val: '30,00' },
  { item: 'Bù lỗ vận hành Năm 1', val: '97,59' },
  { item: 'Tồn kho linh kiện (50 bộ)', val: '19,85' },
  { item: 'Dự phòng (1 tháng định phí)', val: '22,10' },
];

const formatVn = (n: number) =>
  (n < 0 ? '−' : '') + Math.abs(n).toFixed(2).replace('.', ',');

/** Slide 1/2 Chart: Year 1 Quarterly Revenue (R) & Operating Result (R - C) */
const Year1LineChart: React.FC = () => {
  const xAxis = 40;
  const xPlot0 = 76;
  const xPlot1 = 446;
  const yTop = 18;
  const yBot = 118;
  const minVal = -55;
  const maxVal = 122;

  const mapX = (idx: number) => xPlot0 + (idx / 3) * (xPlot1 - xPlot0);
  const mapY = (v: number) => yBot - ((v - minVal) / (maxVal - minVal)) * (yBot - yTop);

  const ticksY = [-50, 0, 50, 100];
  const revLine = Y1_QUARTERS.map((d, i) => `${mapX(i).toFixed(1)},${mapY(d.r).toFixed(1)}`).join(' ');
  const kqLine = Y1_QUARTERS.map((d, i) => `${mapX(i).toFixed(1)},${mapY(d.kq).toFixed(1)}`).join(' ');

  return (
    <svg
      viewBox="0 0 480 144"
      className="w-full h-auto block"
      role="img"
      aria-label="Đồ thị Doanh thu và Kết quả vận hành 4 quý Năm 1"
    >
      {ticksY.map((val) => {
        const y = mapY(val);
        const isZero = val === 0;
        return (
          <g key={val}>
            <line
              x1={xAxis}
              y1={y}
              x2={xPlot1 + 18}
              y2={y}
              stroke={isZero ? '#111827' : '#CBD5E1'}
              strokeWidth={isZero ? 1.5 : 1}
              strokeDasharray={isZero ? undefined : '3 3'}
            />
            <text
              x={xAxis - 7}
              y={y + 3.5}
              textAnchor="end"
              fontSize="9.5"
              fontWeight={isZero ? '800' : '600'}
              fill={isZero ? '#111827' : '#64748B'}
              fontFamily="JetBrains Mono, monospace"
            >
              {val}
            </text>
          </g>
        );
      })}

      {/* Lines */}
      <polyline fill="none" stroke="#111827" strokeWidth="2.6" points={revLine} />
      <polyline fill="none" stroke="#E85D3F" strokeWidth="2.6" points={kqLine} />

      {/* Points + Value Labels + X Labels */}
      {Y1_QUARTERS.map((d, i) => {
        const x = mapX(i);
        const yR = mapY(d.r);
        const yK = mapY(d.kq);
        return (
          <g key={d.label}>
            <circle cx={x} cy={yR} r="4" fill="#0D9488" stroke="#111827" strokeWidth="1.6" />
            <text
              x={x}
              y={yR - 8}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="800"
              fill="#111827"
              fontFamily="JetBrains Mono, monospace"
            >
              {d.r.toFixed(0)}
            </text>

            <circle cx={x} cy={yK} r="4" fill="#E85D3F" stroke="#111827" strokeWidth="1.6" />
            <text
              x={x}
              y={yK + 13}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="800"
              fill="#C2410C"
              fontFamily="JetBrains Mono, monospace"
            >
              {formatVn(d.kq)}
            </text>

            <text
              x={x}
              y={139}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#334155"
              fontFamily="Be Vietnam Pro, sans-serif"
            >
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/** Slide 2/2 Chart: 16-Quarter 4-Year Simulation (+18%/year) */
const FourYearSimChart: React.FC = () => {
  const x0 = 46;
  const x1 = 972;
  const yTop = 12;
  const yBot = 116;
  const minVal = -52;
  const maxVal = 165;

  const mapX = (idx: number) => x0 + (idx / (SIM_16Q.length - 1)) * (x1 - x0);
  const mapY = (v: number) => yBot - ((v - minVal) / (maxVal - minVal)) * (yBot - yTop);

  const ticksY = [-50, 0, 50, 100, 150];
  const revLine = SIM_16Q.map((d, i) => `${mapX(i).toFixed(1)},${mapY(d.r).toFixed(1)}`).join(' ');
  const kqLine = SIM_16Q.map((d, i) => `${mapX(i).toFixed(1)},${mapY(d.kq).toFixed(1)}`).join(' ');
  const zeroY = mapY(0);

  return (
    <svg
      viewBox="0 0 1000 136"
      className="w-full h-auto block"
      role="img"
      aria-label="Mô phỏng 4 năm theo 16 quý tăng trưởng 18% mỗi năm, hòa vốn vào Năm 4"
    >
      {/* Subtle Year 4 break-even highlight band */}
      <rect
        x={mapX(12) - 18}
        y={yTop - 3}
        width={x1 - mapX(12) + 32}
        height={yBot - yTop + 6}
        rx="6"
        fill="#E8F3EC"
        fillOpacity="0.85"
      />

      {/* Horizontal gridlines + Y ticks */}
      {ticksY.map((val) => {
        const y = mapY(val);
        const isZero = val === 0;
        return (
          <g key={val}>
            <line
              x1={x0 - 4}
              y1={y}
              x2={x1 + 12}
              y2={y}
              stroke={isZero ? '#111827' : '#CBD5E1'}
              strokeWidth={isZero ? 1.5 : 1}
              strokeDasharray={isZero ? undefined : '3 3'}
            />
            <text
              x={x0 - 10}
              y={y + 3.5}
              textAnchor="end"
              fontSize="10"
              fontWeight={isZero ? '800' : '600'}
              fill={isZero ? '#111827' : '#64748B'}
              fontFamily="JetBrains Mono, monospace"
            >
              {val}
            </text>
          </g>
        );
      })}

      {/* Positive area under VH curve in Year 4 */}
      <polygon
        points={`${mapX(13).toFixed(1)},${zeroY.toFixed(1)} ${mapX(14).toFixed(1)},${mapY(5.27).toFixed(1)} ${mapX(15).toFixed(1)},${mapY(10.71).toFixed(1)} ${mapX(15).toFixed(1)},${zeroY.toFixed(1)}`}
        fill="#2DD4BF"
        fillOpacity="0.35"
      />

      {/* Revenue & Operating Result lines */}
      <polyline fill="none" stroke="#111827" strokeWidth="2.5" points={revLine} />
      <polyline fill="none" stroke="#E85D3F" strokeWidth="2.5" points={kqLine} />

      {/* Dots & X labels */}
      {SIM_16Q.map((d, i) => {
        const x = mapX(i);
        const yR = mapY(d.r);
        const yK = mapY(d.kq);
        const isPos = d.kq > 0;
        return (
          <g key={d.label}>
            <circle cx={x} cy={yR} r="3.6" fill="#111827" stroke="#FFFFFF" strokeWidth="1.1" />
            <circle
              cx={x}
              cy={yK}
              r={isPos ? '4.2' : '3.6'}
              fill={isPos ? '#0D9488' : '#E85D3F'}
              stroke="#FFFFFF"
              strokeWidth="1.1"
            />
            <text
              x={x}
              y={131}
              textAnchor="middle"
              fontSize="9.8"
              fontWeight={i >= 12 ? '800' : '600'}
              fill={i >= 12 ? '#0F766E' : '#475569'}
              fontFamily="JetBrains Mono, monospace"
            >
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const RevenueSection: React.FC = () => {
  const [slide, setSlide] = useState(0);
  const current = SLIDES[slide];

  return (
    <section id="revenue" className="pitch-scene bg-[#111827] text-white py-6 sm:py-7">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        {/* Top Header + Controls + 2 Tactile Tabs */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Eyebrow
              text="KHỐI 5 · R$ · PHẠM TRÀ ĐÌNH BẢO · DÒNG DOANH THU (REVENUE STREAMS)"
              dark
              accent="teal"
            />
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setSlide((s) => Math.max(0, s - 1))}
                disabled={slide === 0}
                className="px-2.5 py-1 rounded-[5px] border-2 border-slate-500 bg-slate-800 hover:border-[#F5B82E] hover:text-[#F5B82E] text-white disabled:opacity-35 text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                aria-label="Slide trước"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Trước</span>
              </button>
              <span className="font-mono-tech text-xs font-extrabold px-2.5 py-1 rounded-[5px] bg-[#F5B82E] text-[#111827] border-2 border-[#F5B82E]">
                {slide + 1} / {SLIDES.length}
              </span>
              <button
                type="button"
                onClick={() => setSlide((s) => Math.min(SLIDES.length - 1, s + 1))}
                disabled={slide === SLIDES.length - 1}
                className="px-2.5 py-1 rounded-[5px] border-2 border-slate-500 bg-slate-800 hover:border-[#F5B82E] hover:text-[#F5B82E] text-white disabled:opacity-35 text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                aria-label="Slide tiếp"
              >
                <span>Tiếp</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SLIDES.map((s) => {
              const active = slide === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlide(s.id)}
                  className={`px-3 py-1 rounded-[6px] border-2 text-xs font-bold cursor-pointer transition-transform inline-flex items-center gap-2 ${
                    active
                      ? 'bg-[#F5B82E] text-[#111827] border-white shadow-[3px_3px_0px_#E85D3F] -translate-x-0.5 -translate-y-0.5'
                      : 'bg-slate-800/90 text-slate-100 border-slate-600 hover:border-[#2DD4BF] hover:bg-slate-800'
                  }`}
                >
                  <span
                    className={`font-mono-tech text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                      active
                        ? 'bg-[#111827] text-[#F5B82E]'
                        : 'bg-slate-900 text-[#2DD4BF] border border-slate-600'
                    }`}
                  >
                    {s.badge}
                  </span>
                  <span>{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Crisp Tactile Slide Canvas Floating on Dark Charcoal Band */}
        <div className="bg-white text-[#111827] border-2 border-white rounded-[8px] shadow-[6px_6px_0px_#0D9488] overflow-hidden">
          {/* ============================================================== */}
          {/* SLIDE 1/2: 2.5. Dòng doanh thu — Nguồn thu, Định giá & Năm 1   */}
          {/* ============================================================== */}
          {slide === 0 && (
            <div className="p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b-2 border-dashed border-slate-200">
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#111827] leading-tight">
                  2.5. Dòng doanh thu —{' '}
                  <span className="amber-highlight">Nguồn thu, Định giá &amp; Năm 1</span>
                </h2>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#E8F3EC] text-[#0F766E] border-2 border-[#111827] px-2.5 py-0.5 rounded-[4px]">
                  <BarChart3 className="w-3.5 h-3.5" />
                  {current.tag}
                </span>
              </div>

              {/* TOP 3 CARDS: 2.5.1 | 2.5.2 | 2.5.3 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
                {/* 2.5.1 Khách hàng & Tỷ trọng */}
                <div className="lg:col-span-3 bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[3px_3px_0px_#0D9488] p-3.5 flex flex-col justify-between gap-3">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-1.5 font-display font-extrabold text-xs sm:text-[13px] text-[#111827]">
                      <Users className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                      <span>2.5.1 Khách hàng &amp; Tỷ trọng</span>
                    </div>

                    <div className="bg-[#E8F3EC] border-2 border-[#0D9488] rounded-[6px] px-3 py-2 text-center">
                      <div className="font-display font-extrabold text-sm text-[#0F766E]">
                        100% doanh thu cơ sở
                      </div>
                      <div className="text-[11px] text-slate-700 mt-0.5">
                        Bán đứt mạch + App cơ bản (Asset Sale)
                      </div>
                    </div>

                    <ul className="space-y-1.5 text-[11.5px] text-slate-700 leading-snug">
                      <li className="flex items-start gap-1.5">
                        <span className="text-[#0D9488] font-bold">•</span>
                        <span>
                          <strong className="text-[#111827]">Bán cho:</strong> Xưởng đóng &amp; lắp
                          pin xe điện (khối pin 5,5–9,0 tr).
                        </span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-[#0D9488] font-bold">•</span>
                        <span>
                          <strong className="text-[#111827]">Người dùng:</strong> Kỹ thuật viên
                          xưởng &amp; chủ xe (SmartBMS App).
                        </span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-[#0D9488] font-bold">•</span>
                        <span>
                          <strong className="text-[#111827]">Mở rộng (Năm 2–3):</strong> Phụ
                          kiện/dịch vụ KT &amp; thuê bao đội xe (0% Năm 1).
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* 2.5.2 Định giá & Mức sẵn sàng chi trả */}
                <div className="lg:col-span-5 bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[3px_3px_0px_#111827] p-3.5 flex flex-col justify-between gap-2.5">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 font-display font-extrabold text-xs sm:text-[13px] text-[#111827]">
                      <Tag className="w-3.5 h-3.5 text-[#E85D3F] shrink-0" />
                      <span>2.5.2 Định giá &amp; Mức sẵn sàng chi trả</span>
                    </div>

                    <div className="overflow-x-auto rounded-[5px] border-[1.5px] border-[#111827]">
                      <table className="w-full min-w-[340px] border-collapse text-[11.5px]">
                        <thead>
                          <tr className="bg-[#111827] text-white font-display font-bold">
                            <th className="py-1.5 px-2 text-left border-r border-slate-700">
                              Mạch BMS tham chiếu
                            </th>
                            <th className="py-1.5 px-2 text-right border-r border-slate-700 whitespace-nowrap">
                              Giá (đ/bộ)
                            </th>
                            <th className="py-1.5 px-2 text-left">Phân khúc</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {BENCHMARK_ROWS.map((r) => (
                            <tr
                              key={r.model}
                              className={
                                r.tone === 'hero'
                                  ? 'bg-[#E8F3EC] font-extrabold text-[#0F766E]'
                                  : r.tone === 'amber'
                                    ? 'bg-[#FEF3C7]/70 text-[#111827]'
                                    : 'bg-white text-slate-800'
                              }
                            >
                              <td className="py-1.5 px-2 border-r border-slate-200">{r.model}</td>
                              <td className="py-1.5 px-2 text-right font-mono-tech font-bold border-r border-slate-200 whitespace-nowrap">
                                {r.price}
                              </td>
                              <td className="py-1.5 px-2">{r.segment}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="bg-[#FEF3C7] border-[1.5px] border-[#D97706] rounded-[5px] px-3 py-1.5 text-[11.5px] text-[#111827]">
                    <strong className="text-[#B45309]">So với JBD:</strong> Chênh{' '}
                    <strong>+480k/bộ</strong> (5,3–8,7% giá pin)
                  </div>
                </div>

                {/* 2.5.3 Giá theo kênh & Thu tiền */}
                <div className="lg:col-span-4 bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[3px_3px_0px_#F5B82E] p-3.5 flex flex-col justify-between gap-2.5">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 font-display font-extrabold text-xs sm:text-[13px] text-[#111827]">
                      <Receipt className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                      <span>2.5.3 Giá theo kênh &amp; Thu tiền</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-[#E8F3EC] border-2 border-[#0D9488] rounded-[6px] p-2 text-center flex flex-col justify-between gap-1">
                        <span className="font-mono-tech text-[9.5px] font-extrabold bg-[#0D9488] text-white px-1.5 py-0.5 rounded">
                          CHỦ LỰC N1
                        </span>
                        <div>
                          <div className="font-display font-extrabold text-xs text-[#111827]">
                            Xưởng – Sỉ
                          </div>
                          <div className="font-mono-tech font-extrabold text-[11px] text-[#0F766E] mt-0.5">
                            900.000 đ/bộ
                          </div>
                          <div className="text-[10px] font-semibold text-slate-700">
                            5–10 bộ/đơn
                          </div>
                        </div>
                        <div className="text-[9.5px] text-slate-600">Giá trước VAT</div>
                      </div>

                      <div className="bg-white border-[1.5px] border-[#111827] rounded-[6px] p-2 text-center flex flex-col justify-between gap-1">
                        <span className="font-mono-tech text-[9.5px] font-extrabold bg-slate-200 text-[#111827] px-1.5 py-0.5 rounded">
                          ĐƠN MẪU
                        </span>
                        <div>
                          <div className="font-display font-extrabold text-xs text-[#111827]">
                            Lắp thử
                          </div>
                          <div className="font-mono-tech font-extrabold text-[11px] text-[#111827] mt-0.5">
                            990.000 đ/bộ
                          </div>
                          <div className="text-[10px] font-semibold text-slate-700">1–4 bộ/đơn</div>
                        </div>
                        <div className="text-[9.5px] text-slate-600 leading-tight">
                          Trừ chênh lệch vào đơn sỉ đầu
                        </div>
                      </div>

                      <div className="bg-white border-[1.5px] border-[#111827] rounded-[6px] p-2 text-center flex flex-col justify-between gap-1">
                        <span className="font-mono-tech text-[9.5px] font-extrabold bg-slate-200 text-[#111827] px-1.5 py-0.5 rounded">
                          NĂM 2–3
                        </span>
                        <div>
                          <div className="font-display font-extrabold text-xs text-[#111827]">
                            Đại lý MT
                          </div>
                          <div className="font-mono-tech font-extrabold text-[11px] text-[#111827] mt-0.5">
                            Giá – CK
                          </div>
                          <div className="text-[10px] font-semibold text-slate-700">
                            Theo lô đại lý
                          </div>
                        </div>
                        <div className="text-[9.5px] text-slate-600 leading-tight">
                          Theo biến phí &amp; số dư đảm phí
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border-2 border-[#111827] rounded-[6px] px-3 py-2 space-y-0.5">
                    <div className="font-mono-tech text-[10px] font-extrabold text-[#0F766E] uppercase">
                      CÔNG THỨC THU TIỀN
                    </div>
                    <div className="text-xs text-[#111827]">
                      <strong>Thu =</strong> 50% cọc (đặt đơn) + 50% tất toán (nghiệm thu)
                    </div>
                  </div>
                </div>
              </div>

              {/* BOTTOM ROW: 2.5.4 Table (left) + Year 1 Chart (right) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
                {/* 2.5.4 Bảng 1. Doanh thu dự phóng Năm 1 */}
                <div className="lg:col-span-6 bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] p-3.5 flex flex-col justify-between gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-extrabold text-xs sm:text-[13px] text-[#111827]">
                      2.5.4 Bảng 1. Doanh thu dự phóng Năm 1
                    </span>
                    <span className="font-mono-tech text-[10.5px] font-bold text-slate-500">
                      Triệu đồng
                    </span>
                  </div>

                  {/* Formula strip */}
                  <div className="bg-white border-[1.5px] border-[#111827] rounded-[5px] px-3 py-1.5 text-center space-y-0.5">
                    <div className="font-mono-tech text-[11.5px] font-extrabold flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5">
                      <span className="text-[#0F766E]">R = Q × 0,900</span>
                      <span className="text-slate-300">|</span>
                      <span className="text-[#111827]">C = 66,30 + 0,447 × Q</span>
                      <span className="text-slate-300">|</span>
                      <span className="text-[#E85D3F]">KQ = R − C</span>
                    </div>
                    <div className="text-[10.5px] text-slate-600">
                      Định phí 66,30 tr/quý · Biến phí 447k/bộ (397k SX + 50k công KT)
                    </div>
                  </div>

                  {/* Quarterly Table */}
                  <div className="overflow-x-auto rounded-[5px] border-[1.5px] border-[#111827]">
                    <table className="w-full min-w-[420px] border-collapse text-xs">
                      <thead>
                        <tr className="bg-[#111827] text-white font-display font-bold">
                          <th className="py-1.5 px-2.5 text-left border-r border-slate-700">
                            Chỉ tiêu
                          </th>
                          {Y1_QUARTERS.map((q) => (
                            <th
                              key={q.label}
                              className="py-1.5 px-2 text-right border-r border-slate-700"
                            >
                              {q.label}
                            </th>
                          ))}
                          <th className="py-1.5 px-2.5 text-right">Cả năm</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 font-mono-tech">
                        <tr className="bg-white">
                          <td className="py-1.5 px-2.5 font-sans text-slate-800 border-r border-slate-200">
                            Sản lượng Q (bộ)
                          </td>
                          {Y1_QUARTERS.map((q) => (
                            <td
                              key={q.label}
                              className="py-1.5 px-2 text-right border-r border-slate-200"
                            >
                              {q.q}
                            </td>
                          ))}
                          <td className="py-1.5 px-2.5 text-right font-extrabold text-[#111827]">
                            370
                          </td>
                        </tr>
                        <tr className="bg-[#E8F3EC] font-extrabold text-[#111827]">
                          <td className="py-1.5 px-2.5 font-sans border-r border-slate-200">
                            Doanh thu trước VAT (R)
                          </td>
                          {Y1_QUARTERS.map((q) => (
                            <td
                              key={q.label}
                              className="py-1.5 px-2 text-right border-r border-slate-200"
                            >
                              {formatVn(q.r)}
                            </td>
                          ))}
                          <td className="py-1.5 px-2.5 text-right text-[#0F766E]">333,00</td>
                        </tr>
                        <tr className="bg-white">
                          <td className="py-1.5 px-2.5 font-sans text-slate-800 border-r border-slate-200">
                            Chi phí vận hành (C)
                          </td>
                          {Y1_QUARTERS.map((q) => (
                            <td
                              key={q.label}
                              className="py-1.5 px-2 text-right border-r border-slate-200"
                            >
                              {formatVn(q.c)}
                            </td>
                          ))}
                          <td className="py-1.5 px-2.5 text-right font-semibold text-slate-800">
                            430,59
                          </td>
                        </tr>
                        <tr className="bg-rose-50/80 font-extrabold text-[#C2410C]">
                          <td className="py-1.5 px-2.5 font-sans border-r border-slate-200">
                            Kết quả vận hành (R − C)
                          </td>
                          {Y1_QUARTERS.map((q) => (
                            <td
                              key={q.label}
                              className="py-1.5 px-2 text-right border-r border-slate-200"
                            >
                              {formatVn(q.kq)}
                            </td>
                          ))}
                          <td className="py-1.5 px-2.5 text-right">−97,59</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* BIỂU ĐỒ Đồ thị Doanh thu & Kết quả VH Năm 1 */}
                <div className="lg:col-span-6 bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] p-3.5 flex flex-col justify-between gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 font-display font-extrabold text-xs sm:text-[13px] text-[#111827]">
                      <span className="font-mono-tech text-[10px] font-extrabold bg-[#0D9488] text-white px-1.5 py-0.5 rounded">
                        BIỂU ĐỒ
                      </span>
                      <span>Đồ thị Doanh thu &amp; Kết quả VH Năm 1</span>
                    </div>
                    <span className="font-mono-tech text-[10.5px] font-bold text-slate-500">
                      Triệu đồng
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-bold">
                    <span className="inline-flex items-center gap-1.5 text-[#111827]">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#0D9488] border border-[#111827]" />
                      <span>Doanh thu trước VAT (R)</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#C2410C]">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E85D3F] border border-[#111827]" />
                      <span>Chênh lệch thu − chi (Kết quả VH)</span>
                    </span>
                  </div>

                  <div className="bg-white border-[1.5px] border-[#111827] rounded-[6px] px-2 pt-2 pb-1">
                    <Year1LineChart />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* SLIDE 2/2: 2.5. Mô phỏng 4 năm (+18%/năm), Hòa vốn & Thuế      */}
          {/* ============================================================== */}
          {slide === 1 && (
            <div className="p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b-2 border-dashed border-slate-200">
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#111827] leading-tight">
                  2.5. Dòng doanh thu —{' '}
                  <span className="amber-highlight">
                    Mô phỏng 4 năm (+18%/năm), Hòa vốn &amp; Thuế
                  </span>
                </h2>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#FEF3C7] text-[#B45309] border-2 border-[#111827] px-2.5 py-0.5 rounded-[4px]">
                  <LineChart className="w-3.5 h-3.5" />
                  {current.tag}
                </span>
              </div>

              {/* TOP FULL-WIDTH: 16-Quarter Simulation Chart + 4 Year Cards */}
              <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] p-3 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <div className="flex items-center gap-2 font-display font-extrabold text-xs sm:text-[13px] text-[#111827]">
                      <span className="font-mono-tech text-[10px] font-extrabold bg-[#0D9488] text-white px-1.5 py-0.5 rounded">
                        BIỂU ĐỒ
                      </span>
                      <span>Mô phỏng 4 năm theo 16 quý (+18%/năm)</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-[10.5px] font-bold">
                      <span className="inline-flex items-center gap-1.5 text-[#111827]">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#111827]" />
                        <span>Doanh thu trước VAT (R, triệu đồng)</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#C2410C]">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#E85D3F]" />
                        <span>Chênh lệch thu − chi (Kết quả VH, triệu đồng)</span>
                      </span>
                    </div>
                  </div>
                  <div className="font-mono-tech text-[10.5px] font-extrabold bg-[#111827] text-[#F5B82E] px-2.5 py-0.5 rounded-[4px]">
                    Tổng 4 năm: 1.930 bộ · R = 1.737,00 tr · VH = −186,51 tr
                  </div>
                </div>

                <div className="bg-white border-[1.5px] border-[#111827] rounded-[6px] px-2 pt-1 pb-0.5">
                  <FourYearSimChart />
                </div>

                {/* 4 Yearly Milestone Tiles */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                  {YEAR_SUMMARY.map((y) => (
                    <div
                      key={y.title}
                      className={`rounded-[6px] border-2 px-2.5 py-1.5 text-center ${
                        y.positive
                          ? 'bg-[#E8F3EC] border-[#0D9488] shadow-[3px_3px_0px_#0D9488]'
                          : 'bg-white border-[#111827]'
                      }`}
                    >
                      <div
                        className={`font-display font-extrabold text-[10.5px] inline-flex items-center gap-1 ${
                          y.positive ? 'text-[#0F766E]' : 'text-[#111827]'
                        }`}
                      >
                        <span>{y.title}</span>
                        {y.positive && <CheckCircle2 className="w-3 h-3 text-[#0D9488]" />}
                      </div>
                      <div className="text-[10.5px] font-mono-tech text-slate-700">
                        {y.stats} ·{' '}
                        <strong className={y.positive ? 'text-[#0F766E]' : 'text-[#C2410C]'}>
                          {y.vh}
                        </strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* BOTTOM SPLIT: 2.5.5 Hòa vốn & Vốn mồi (left) | 2.5.6 Tổ chức & Giả định thuế (right) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
                {/* 2.5.5 Hòa vốn vận hành & Vốn mồi Năm 1 */}
                <div className="lg:col-span-7 bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[3px_3px_0px_#0D9488] p-3 space-y-2">
                  <div className="flex items-center gap-1.5 font-display font-extrabold text-xs sm:text-[13px] text-[#111827]">
                    <Scale className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                    <span>2.5.5 Hòa vốn vận hành &amp; Vốn mồi Năm 1</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
                    <ul className="md:col-span-6 space-y-1 text-[11.5px] text-slate-700 leading-snug">
                      <li className="flex items-start gap-1.5">
                        <span className="text-[#0D9488] font-bold">•</span>
                        <span>
                          <strong className="text-[#111827]">Số dư đảm phí:</strong>{' '}
                          <strong className="text-[#0F766E]">453k/bộ</strong> (50,33% giá bán)
                        </span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-[#0D9488] font-bold">•</span>
                        <span>
                          <strong className="text-[#111827]">Hòa vốn vận hành:</strong>{' '}
                          <strong>49/tháng · 147/quý · 586 bộ/năm</strong> (527,4 tr)
                        </span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-[#0D9488] font-bold">•</span>
                        <span>
                          <strong className="text-[#111827]">Hòa vốn kế toán:</strong>{' '}
                          <strong>51 bộ/tháng</strong> (phân bổ 30 tr / 3 năm)
                        </span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-[#0D9488] font-bold">•</span>
                        <span>
                          <strong className="text-[#111827]">Kịch bản +18%:</strong> Năm 4 đạt{' '}
                          <strong className="text-[#0F766E]">608 bộ → hòa vốn (+10,22 tr)</strong>
                        </span>
                      </li>
                    </ul>

                    <div className="md:col-span-6 overflow-x-auto rounded-[6px] border-[1.5px] border-[#111827]">
                      <table className="w-full border-collapse text-[11.5px]">
                        <thead>
                          <tr className="bg-[#111827] text-white font-display font-bold">
                            <th className="py-1 px-2 text-left border-r border-slate-700">
                              Bảng 3. Vốn mồi Năm 1 [EST]
                            </th>
                            <th className="py-1 px-2 text-right whitespace-nowrap">Triệu vnđ</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {SEED_ROWS.map((row, idx) => (
                            <tr key={row.item} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF7F2]'}>
                              <td className="py-1 px-2 text-slate-800 border-r border-slate-200">
                                {row.item}
                              </td>
                              <td className="py-1 px-2 text-right font-mono-tech font-bold text-[#111827]">
                                {row.val}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          <tr className="bg-[#E8F3EC] border-t-2 border-[#111827] font-display font-extrabold text-[#0F766E]">
                            <td className="py-1 px-2 border-r border-[#111827]/20">Tổng</td>
                            <td className="py-1 px-2 text-right font-mono-tech text-xs">169,54</td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>
                </div>

                {/* 2.5.6 Tổ chức & Giả định thuế */}
                <div className="lg:col-span-5 bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[3px_3px_0px_#F5B82E] p-3 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-display font-extrabold text-xs sm:text-[13px] text-[#111827]">
                    <Receipt className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                    <span>2.5.6 Tổ chức &amp; Giả định thuế</span>
                  </div>

                  <div className="space-y-1.5 text-[11.5px] text-slate-700 leading-snug">
                    <div className="bg-white border-[1.5px] border-[#111827] rounded-[5px] px-2.5 py-1.5">
                      <strong className="text-[#111827]">Tổ chức:</strong> Nhóm ươm tạo → Công ty
                      cổ phần [H] khi gọi vốn (đứng tên hợp đồng, hóa đơn, bảo hành).
                    </div>
                    <div className="bg-white border-[1.5px] border-[#111827] rounded-[5px] px-2.5 py-1.5">
                      <strong className="text-[#111827]">VAT 10% [H]:</strong> Giá dự phóng chưa
                      VAT (900k). Cộng VAT 10%: khách trả <strong>990k/bộ</strong> (900k + 90k
                      thuế).
                    </div>
                    <div className="bg-[#E8F3EC] border-[1.5px] border-[#0D9488] rounded-[5px] px-2.5 py-1.5">
                      <strong className="text-[#0F766E]">Thuế TNDN (N1–4):</strong> Lỗ N1–3, dương
                      +10,22 tr ở N4 → <strong>Thuế dự phóng = 0</strong> (áp dụng chuyển lỗ theo
                      quy định).
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
