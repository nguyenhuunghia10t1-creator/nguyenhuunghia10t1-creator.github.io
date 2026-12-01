import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Coins,
  Cpu,
  Factory,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { Eyebrow } from '../ui/Primitives';
import { SystemArchitectureSlide } from './SystemArchitectureSlide';

const SLIDES = [
  { id: 0, badge: 'KA · 1/5', label: 'PBL5 → MVP thương mại', block: 'KEY ACTIVITIES · HOẠT ĐỘNG CHÍNH' },
  { id: 1, badge: 'KA · 2/5', label: 'Sơ đồ khối 2S1P', block: 'KEY ACTIVITIES · HOẠT ĐỘNG CHÍNH' },
  { id: 2, badge: 'KA · 3/5', label: 'Sản xuất & QC nội bộ', block: 'KEY ACTIVITIES · HOẠT ĐỘNG CHÍNH' },
  { id: 3, badge: 'KR · 4/5', label: 'Kỹ thuật & Đội ngũ', block: 'KEY RESOURCES · NGUỒN LỰC CHÍNH' },
  { id: 4, badge: 'KR · 5/5', label: 'Nguồn vốn & CAPEX', block: 'KEY RESOURCES · NGUỒN LỰC CHÍNH' },
];

const RD_ROADMAP = [
  {
    num: '01',
    title: '1S1P',
    desc: 'Đo điện áp, dòng điện, nhiệt độ.',
    tag: 'Nền tảng PBL5',
    highlight: false,
  },
  {
    num: '02',
    title: '2S1P',
    desc: 'Giám sát từng cell, mở rộng đo lường.',
    tag: 'Nguyên mẫu PBL5',
    highlight: false,
  },
  {
    num: '03',
    title: '13S–16S',
    desc: 'Thiết kế lại phần cứng 48V–40A, bảo vệ độc lập.',
    tag: 'Mục tiêu thương mại',
    highlight: true,
  },
  {
    num: '04',
    title: '10 mẫu MVP',
    desc: 'Kiểm chứng an toàn, SoC/SoH, App và Event Log.',
    tag: 'Kế hoạch thử nghiệm',
    highlight: true,
  },
];

const PROD_STEPS = [
  { num: '01', label: 'Thiết kế & BOM', owner: 'Nội bộ', external: false, focus: false },
  { num: '02', label: 'Gia công PCB/SMT', owner: 'Thuê ngoài', external: true, focus: false },
  { num: '03', label: 'Nạp firmware & hiệu chuẩn', owner: 'Nội bộ', external: false, focus: false },
  { num: '04', label: 'QC 100% & truy xuất QR', owner: 'Nội bộ', external: false, focus: true },
  { num: '05', label: 'Bàn giao, hỗ trợ, bảo hành', owner: 'Nội bộ', external: false, focus: false },
];

const YEAR_RAMP = [
  { year: 'Năm 1', units: 240, shops: '3 xưởng', monthly: '20 bộ/tháng', qc: '120 giờ QC', barBg: '#2DD4BF' },
  { year: 'Năm 2', units: 420, shops: '4 xưởng', monthly: '35 bộ/tháng', qc: '210 giờ QC', barBg: '#0D9488' },
  { year: 'Năm 3', units: 540, shops: '6 xưởng', monthly: '45 bộ/tháng', qc: '270 giờ QC', barBg: '#F5B82E' },
  { year: 'Năm 4', units: 660, shops: '8 xưởng', monthly: '55 bộ/tháng', qc: '330 giờ QC', barBg: '#E85D3F' },
];

const KR_CARDS = [
  {
    code: 'KR1',
    title: 'Vật chất',
    sub: 'BÀN KIỂM THỬ & LAB',
    icon: Cpu,
    accent: '#0D9488',
    accentSoft: '#CCFBF1',
    accentText: '#0F766E',
    items: [
      { head: 'Nguyên mẫu PBL5', body: '1S1P và 2S1P' },
      { head: 'Thiết bị đo kiểm', body: 'Nguồn DC, tải giả, máy đo, camera nhiệt' },
      { head: 'Test Jig & phòng kỹ thuật', body: 'Nạp firmware, QC, kho dự phòng' },
    ],
  },
  {
    code: 'KR2',
    title: 'Trí tuệ',
    sub: 'TÀI SẢN KỸ THUẬT',
    icon: Code2,
    accent: '#E85D3F',
    accentSoft: '#FFEDD5',
    accentText: '#C2410C',
    items: [
      { head: 'Thiết kế & mã nguồn', body: 'Sơ đồ mạch, PCB, firmware' },
      { head: 'Mô hình & dữ liệu', body: 'SoC/SoH, dữ liệu và hồ sơ test' },
      { head: 'Phần mềm', body: 'Dashboard; App và Event Log mục tiêu' },
    ],
  },
  {
    code: 'KR3',
    title: 'Con người',
    sub: '07 THÀNH VIÊN',
    icon: Users,
    accent: '#D97706',
    accentSoft: '#FEF3C7',
    accentText: '#B45309',
    items: [
      { head: '4 thành viên kỹ thuật', body: 'R&D, AI/firmware, QC, sản xuất' },
      { head: '3 thành viên BMC', body: 'Thị trường, bán hàng, hậu mãi' },
      { head: 'Mở rộng theo nhu cầu', body: 'Bổ sung nhân sự bán thời gian' },
    ],
  },
];

const CAPEX_BARS = [
  { label: 'Bàn kiểm thử & thiết bị QC', val: '14 tr', pct: 100, color: '#0D9488' },
  { label: '10 mẫu MVP & test an toàn', val: '11 tr', pct: 79, color: '#E85D3F' },
  { label: 'Test Jig & 2 hộp demo', val: '5 tr', pct: 36, color: '#F5B82E' },
];

export const EngineeringOpsSection: React.FC = () => {
  const [slide, setSlide] = useState(0);
  const current = SLIDES[slide];

  return (
    <section id="ka-kr" className="pitch-scene bg-[#FAF7F2] bg-tech-grid-light py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3.5">
        {/* Top Header + Tactile 5-Slide Switcher */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Eyebrow
              text={`KHỐI 6–7 · KA & KR · NGUYỄN QUANG TRƯỜNG · ${current.block}`}
              accent="teal"
            />
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setSlide((s) => Math.max(0, s - 1))}
                disabled={slide === 0}
                className="tactile-btn-secondary px-2.5 py-1 disabled:opacity-35 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                aria-label="Slide trước"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Trước</span>
              </button>
              <span className="font-mono-tech text-xs font-extrabold px-2.5 py-1 rounded-[5px] bg-[#111827] text-[#F5B82E] border-2 border-[#111827]">
                {slide + 1} / {SLIDES.length}
              </span>
              <button
                type="button"
                onClick={() => setSlide((s) => Math.min(SLIDES.length - 1, s + 1))}
                disabled={slide === SLIDES.length - 1}
                className="tactile-btn-secondary px-2.5 py-1 disabled:opacity-35 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                aria-label="Slide tiếp"
              >
                <span>Tiếp</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {SLIDES.map((s) => {
              const active = slide === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlide(s.id)}
                  className={`px-2.5 py-1.5 rounded-[6px] border-2 text-[11.5px] font-bold cursor-pointer transition-transform inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#111827] text-white border-[#111827] shadow-[3px_3px_0px_#E85D3F] -translate-x-0.5 -translate-y-0.5'
                      : 'bg-white text-[#111827] border-[#111827] hover:bg-[#E8F3EC]'
                  }`}
                >
                  <span
                    className={`font-mono-tech text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                      active ? 'bg-[#F5B82E] text-[#111827]' : 'bg-[#FAF7F2] text-[#0F766E] border border-slate-300'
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

        {/* NowaPlanet Tactile Content Canvas (Zero "Nguồn:" footer) */}
        <div className="tactile-card-teal bg-white overflow-hidden">
          {/* ============================================================== */}
          {/* SLIDE 1/4: KA — Từ nguyên mẫu PBL5 đến MVP thương mại           */}
          {/* ============================================================== */}
          {slide === 0 && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#111827] leading-tight">
                    Từ nguyên mẫu PBL5 đến{' '}
                    <span className="amber-highlight">MVP thương mại</span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                    R&amp;D phần cứng, firmware và AI &nbsp;|&nbsp; Kiểm thử theo từng cổng nghiệm thu
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#E8F3EC] text-[#0F766E] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <Wrench className="w-3.5 h-3.5" />
                  KEY ACTIVITIES · 1/5
                </span>
              </div>

              {/* 4-Step Development Roadmap */}
              <div className="space-y-3">
                <div className="font-mono-tech text-xs font-extrabold text-[#E85D3F] tracking-wider uppercase">
                  LỘ TRÌNH PHÁT TRIỂN
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {RD_ROADMAP.map((st, idx) => (
                    <div
                      key={st.num}
                      className={`relative rounded-[7px] border-2 border-[#111827] p-4 flex flex-col justify-between gap-3 ${
                        st.highlight
                          ? 'bg-[#E8F3EC] shadow-[4px_4px_0px_#0D9488]'
                          : 'bg-[#FAF7F2] shadow-[3px_3px_0px_#111827]'
                      }`}
                    >
                      {idx < RD_ROADMAP.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-[#F5B82E] text-[#111827] border-2 border-[#111827] items-center justify-center"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      )}
                      <div className="space-y-1.5">
                        <span
                          className={`inline-block font-mono-tech text-[11px] font-extrabold px-2 py-0.5 rounded-[3px] border border-[#111827] ${
                            st.highlight
                              ? 'bg-[#0D9488] text-white'
                              : 'bg-white text-[#111827]'
                          }`}
                        >
                          {st.num}
                        </span>
                        <div className="font-display font-extrabold text-xl text-[#111827]">
                          {st.title}
                        </div>
                        <p className="text-sm text-slate-700 leading-snug">{st.desc}</p>
                      </div>
                      <div
                        className={`font-mono-tech font-extrabold text-[11px] pt-2 border-t border-dashed border-slate-300 ${
                          st.highlight ? 'text-[#0F766E]' : 'text-slate-600'
                        }`}
                      >
                        {st.tag}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Split: PBL5 Measurement Criteria + 48V-40A Safety Gate */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-7 bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] p-5 flex flex-col justify-between gap-3.5">
                  <div className="font-mono-tech text-xs font-extrabold text-[#0F766E] tracking-wider uppercase">
                    TIÊU CHÍ ĐO LƯỜNG PBL5
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { val: '≤ 2,5%', label: 'Điện áp', accent: '#0D9488' },
                      { val: '≤ 3%', label: 'Dòng điện', accent: '#E85D3F' },
                      { val: '≤ 2°C', label: 'Nhiệt độ', accent: '#D97706' },
                    ].map((m) => (
                      <div
                        key={m.label}
                        className="bg-white border-2 border-[#111827] rounded-[6px] p-3.5 shadow-[3px_3px_0px_#111827] space-y-1"
                      >
                        <div
                          className="font-display font-extrabold text-2xl sm:text-3xl"
                          style={{ color: m.accent }}
                        >
                          {m.val}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-[#111827]">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-slate-700">
                    Đối chiếu SoC/SoH và phát hiện bất thường bằng dữ liệu kiểm thử.
                  </p>
                </div>

                <div className="lg:col-span-5 bg-[#111827] text-white border-2 border-[#111827] rounded-[7px] shadow-[5px_5px_0px_#E85D3F] p-6 flex flex-col justify-center gap-3">
                  <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-extrabold text-[#F5B82E] tracking-wider uppercase">
                    <ShieldCheck className="w-4 h-4 text-[#2DD4BF]" />
                    <span>CỔNG AN TOÀN 48V–40A</span>
                  </div>
                  <div className="font-display font-extrabold text-2xl text-white leading-snug">
                    100% bài thử bảo vệ bắt buộc
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Ngắt quá áp, thấp áp, quá dòng, ngắn mạch, quá nhiệt; không phụ thuộc AI.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* SLIDE 2/5: KA — Sơ đồ khối nguyên lý hệ thống AI-BMS 2S1P      */}
          {/* ============================================================== */}
          {slide === 1 && <SystemArchitectureSlide />}

          {/* ============================================================== */}
          {/* SLIDE 3/5: KA — Gia công theo lô, giữ QC trong nội bộ          */}
          {/* ============================================================== */}
          {slide === 2 && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#111827] leading-tight">
                    Gia công theo lô,{' '}
                    <span className="amber-highlight">giữ QC trong nội bộ</span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                    Fabless-lite giúp giảm đầu tư máy móc và giữ quyền kiểm soát chất lượng.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#E8F3EC] text-[#0F766E] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <Factory className="w-3.5 h-3.5" />
                  KEY ACTIVITIES · 3/5
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left: 5 Production Process Rows + 3 Tactile Stat Tiles */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="font-mono-tech text-xs font-extrabold text-[#E85D3F] tracking-wider uppercase">
                      QUY TRÌNH SẢN XUẤT
                    </div>
                    <div className="space-y-2">
                      {PROD_STEPS.map((st) => (
                        <div
                          key={st.num}
                          className={`rounded-[6px] px-4 py-3 border-2 border-[#111827] flex items-center justify-between gap-3 ${
                            st.focus
                              ? 'bg-[#E8F3EC] shadow-[3px_3px_0px_#0D9488]'
                              : 'bg-[#FAF7F2]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="font-mono-tech text-xs font-extrabold text-[#111827] bg-[#F5B82E] px-1.5 py-0.5 rounded-[3px] border border-[#111827]">
                              {st.num}
                            </span>
                            <span
                              className={`text-sm ${
                                st.focus ? 'font-extrabold text-[#111827]' : 'font-semibold text-[#111827]'
                              }`}
                            >
                              {st.label}
                            </span>
                          </div>
                          <span
                            className={`font-mono-tech text-[11px] font-extrabold px-2 py-0.5 rounded border shrink-0 ${
                              st.external
                                ? 'bg-[#FEF3C7] text-[#B45309] border-[#D97706]'
                                : 'bg-[#CCFBF1] text-[#0F766E] border-[#0D9488]'
                            }`}
                          >
                            {st.owner}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3 Dark Tactile Stat Tiles */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { val: '50–150', sub: 'bộ/lô', top: '#2DD4BF' },
                      { val: '55.000 đ', sub: 'PCBA/bộ', top: '#F5B82E' },
                      { val: '30.000 đ', sub: 'QC/bộ', top: '#E85D3F' },
                    ].map((tile) => (
                      <div
                        key={tile.sub}
                        style={{ borderTopColor: tile.top }}
                        className="bg-[#111827] text-white border-2 border-[#111827] border-t-4 rounded-[6px] py-3.5 px-2 text-center shadow-[3px_3px_0px_#0D9488]"
                      >
                        <div className="font-display font-extrabold text-base sm:text-lg text-white">
                          {tile.val}
                        </div>
                        <div className="font-mono-tech text-[11px] text-slate-300 mt-0.5">
                          {tile.sub}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: 4-Year Production & QC Bar Chart */}
                <div className="lg:col-span-7 flex flex-col justify-between bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-mono-tech text-xs font-extrabold text-[#0F766E] tracking-wider uppercase">
                        LỘ TRÌNH 4 NĂM
                      </div>
                      <div className="text-sm font-semibold text-slate-700 mt-0.5">
                        Sản lượng tiêu thụ dự kiến (bộ/năm)
                      </div>
                    </div>
                    <span className="font-mono-tech text-[11px] font-bold bg-white border border-[#111827] px-2.5 py-1 rounded">
                      QC 30 phút/bộ
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-3 sm:gap-5 items-end pt-2">
                    {YEAR_RAMP.map((row) => {
                      const heightPx = Math.round((row.units / 660) * 160);
                      return (
                        <div key={row.year} className="flex flex-col items-center text-center">
                          <div className="w-full h-[196px] flex flex-col items-center justify-end border-b-2 border-[#111827]">
                            <div className="font-display font-extrabold text-base sm:text-xl text-[#111827] mb-1.5">
                              {row.units}
                            </div>
                            <div
                              className="w-4/5 rounded-t-[5px] border-2 border-b-0 border-[#111827] shadow-[3px_0px_0px_#111827] transition-all"
                              style={{ height: `${heightPx}px`, backgroundColor: row.barBg }}
                            />
                          </div>
                          <div className="pt-2.5 space-y-0.5">
                            <div className="font-display font-extrabold text-sm text-[#111827]">
                              {row.year}
                            </div>
                            <div className="text-xs text-slate-600">{row.shops}</div>
                            <div className="text-xs text-slate-600">{row.monthly}</div>
                            <div className="font-mono-tech text-xs font-extrabold text-[#0F766E] pt-0.5">
                              {row.qc}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="text-center font-mono-tech text-xs font-bold text-slate-600 pt-2 border-t border-dashed border-slate-300">
                    QC 30 phút/bộ &nbsp;•&nbsp; Bậc định phí 2 từ năm 3
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* SLIDE 4/5: KR — Nguồn lực kỹ thuật và đội ngũ                   */}
          {/* ============================================================== */}
          {slide === 3 && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#111827] leading-tight">
                    Nguồn lực{' '}
                    <span className="amber-highlight">kỹ thuật và đội ngũ</span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                    Kế thừa năng lực PBL5, bổ sung nguồn lực cho sản phẩm thương mại.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#FEF3C7] text-[#B45309] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <Users className="w-3.5 h-3.5" />
                  KEY RESOURCES · 4/5
                </span>
              </div>

              {/* 3 Tactile KR Pillar Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                {KR_CARDS.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.code}
                      className="relative bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] p-5 shadow-[4px_4px_0px_#111827] space-y-4 overflow-hidden"
                    >
                      <div
                        className="absolute top-0 left-0 right-0 h-1.5"
                        style={{ backgroundColor: card.accent }}
                      />
                      <div className="flex items-start justify-between gap-2 pt-1">
                        <div>
                          <div
                            className="font-mono-tech text-xs font-extrabold"
                            style={{ color: card.accentText }}
                          >
                            {card.code} · {card.sub}
                          </div>
                          <div className="font-display font-extrabold text-2xl text-[#111827] mt-0.5">
                            {card.title}
                          </div>
                        </div>
                        <span
                          className="w-10 h-10 rounded-[6px] border-2 border-[#111827] flex items-center justify-center shrink-0"
                          style={{ backgroundColor: card.accentSoft, color: card.accentText }}
                        >
                          <Icon className="w-5 h-5" />
                        </span>
                      </div>

                      <div className="space-y-3 pt-2 border-t border-dashed border-slate-300">
                        {card.items.map((it) => (
                          <div
                            key={it.head}
                            className="bg-white border border-slate-200 rounded-[5px] p-3"
                          >
                            <div className="font-display font-bold text-sm text-[#111827]">
                              {it.head}
                            </div>
                            <div className="text-xs sm:text-sm text-slate-600 mt-0.5">{it.body}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Intellectual Property Tactile Sage Strip */}
              <div className="bg-[#E8F3EC] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#0D9488] px-5 py-4 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                <div className="font-mono-tech text-xs font-extrabold text-[#111827] bg-[#F5B82E] border-2 border-[#111827] px-3 py-1.5 rounded-[4px] inline-block w-fit tracking-wider uppercase">
                  SỞ HỮU TRÍ TUỆ
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#111827]">
                    Xác minh quyền sở hữu
                  </div>
                  <div className="text-xs text-slate-700">Nhóm / trường</div>
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#111827]">
                    Quản lý Git &amp; giấy phép
                  </div>
                  <div className="text-xs text-slate-700">Trước thương mại hóa</div>
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#111827]">
                    Đăng ký bản quyền, nhãn hiệu
                  </div>
                  <div className="text-xs text-slate-700">Dự kiến năm 1</div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* SLIDE 5/5: KR — Nguồn vốn cho từng cổng phát triển              */}
          {/* ============================================================== */}
          {slide === 4 && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#111827] leading-tight">
                    Nguồn vốn cho{' '}
                    <span className="amber-highlight">từng cổng phát triển</span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                    Tài chính tinh gọn, giải ngân gắn với kiểm chứng kỹ thuật và thị trường.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#FEF3C7] text-[#B45309] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <Coins className="w-3.5 h-3.5" />
                  KEY RESOURCES · 5/5
                </span>
              </div>

              {/* 2 Equal Tactile Cards: Seed Capital 96.25M + Initial CAPEX 30M */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
                {/* Left: KR4 Seed Capital */}
                <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#111827] p-6 space-y-4">
                  <div>
                    <div className="font-mono-tech text-xs font-extrabold text-[#0F766E] tracking-wider uppercase">
                      KR4 / TỔNG VỐN MỒI
                    </div>
                    <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#111827] mt-1">
                      96,25 triệu đồng
                    </div>
                    <div className="text-sm text-slate-600 mt-0.5">
                      13,75 triệu/thành viên nếu chia đều
                    </div>
                  </div>

                  {/* Proportional 4-segment bar */}
                  <div className="h-6 w-full rounded-[4px] overflow-hidden flex border-2 border-[#111827]">
                    <div style={{ width: '31.2%', backgroundColor: '#0D9488' }} title="CAPEX: 30,00 tr" />
                    <div style={{ width: '34.9%', backgroundColor: '#E85D3F' }} title="Bù lỗ vận hành: 33,60 tr" />
                    <div style={{ width: '25.2%', backgroundColor: '#F5B82E' }} title="Vốn lưu động: 24,25 tr" />
                    <div style={{ width: '8.7%', backgroundColor: '#334155' }} title="Đệm thanh khoản: 8,40 tr" />
                  </div>

                  {/* 2x2 Legend */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    {[
                      { label: 'CAPEX', val: '30,00 tr', color: '#0D9488' },
                      { label: 'Bù lỗ vận hành', val: '33,60 tr', color: '#E85D3F' },
                      { label: 'Vốn lưu động', val: '24,25 tr', color: '#F5B82E' },
                      { label: 'Đệm thanh khoản', val: '8,40 tr', color: '#334155' },
                    ].map((it) => (
                      <div
                        key={it.label}
                        className="bg-white border border-slate-300 rounded-[5px] p-2.5 space-y-0.5"
                      >
                        <div className="flex items-center gap-1.5 text-xs text-slate-600">
                          <span
                            className="w-2.5 h-2.5 rounded-[2px] border border-[#111827] shrink-0"
                            style={{ backgroundColor: it.color }}
                          />
                          <span>{it.label}</span>
                        </div>
                        <div className="font-display font-extrabold text-lg text-[#111827] pl-4">
                          {it.val}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Initial CAPEX 30M */}
                <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#0D9488] p-6 space-y-5">
                  <div>
                    <div className="font-mono-tech text-xs font-extrabold text-[#E85D3F] tracking-wider uppercase">
                      ĐẦU TƯ BAN ĐẦU (CAPEX)
                    </div>
                    <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#111827] mt-1">
                      30 triệu đồng
                    </div>
                  </div>

                  <div className="space-y-4">
                    {CAPEX_BARS.map((b) => (
                      <div key={b.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-bold text-[#111827]">{b.label}</span>
                          <span className="font-mono-tech font-extrabold text-[#0F766E]">
                            {b.val}
                          </span>
                        </div>
                        <div className="h-3.5 w-full bg-white border-2 border-[#111827] rounded-[4px] overflow-hidden">
                          <div
                            className="h-full"
                            style={{ width: `${b.pct}%`, backgroundColor: b.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Signature Dark Flow Footer: KR > KA > VP */}
              <div className="bg-[#111827] text-white border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#F5B82E] px-6 py-4 flex flex-wrap items-center justify-around gap-3 font-display font-extrabold text-sm sm:text-base">
                <span className="text-[#2DD4BF]">KR / Nguồn lực</span>
                <ArrowRight className="w-5 h-5 text-[#F5B82E] shrink-0" />
                <span>KA / R&amp;D – QC – sản xuất</span>
                <ArrowRight className="w-5 h-5 text-[#F5B82E] shrink-0" />
                <span className="text-[#F5B82E]">VP / Giá trị cho xưởng pin</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
