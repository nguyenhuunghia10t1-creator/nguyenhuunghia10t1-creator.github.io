import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Eyebrow } from '../ui/Primitives';

const SLIDES = [
  { id: 0, badge: 'KA · 1/4', label: 'PBL5 → MVP thương mại', block: 'KEY ACTIVITIES · HOẠT ĐỘNG CHÍNH' },
  { id: 1, badge: 'KA · 2/4', label: 'Sản xuất & QC nội bộ', block: 'KEY ACTIVITIES · HOẠT ĐỘNG CHÍNH' },
  { id: 2, badge: 'KR · 3/4', label: 'Kỹ thuật & Đội ngũ', block: 'KEY RESOURCES · NGUỒN LỰC CHÍNH' },
  { id: 3, badge: 'KR · 4/4', label: 'Nguồn vốn & CAPEX', block: 'KEY RESOURCES · NGUỒN LỰC CHÍNH' },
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
  { year: 'Năm 1', units: 240, shops: '3 xưởng', monthly: '20 bộ/tháng', qc: '120 giờ QC', barBg: '#6B9CE8' },
  { year: 'Năm 2', units: 420, shops: '4 xưởng', monthly: '35 bộ/tháng', qc: '210 giờ QC', barBg: '#5C92E5' },
  { year: 'Năm 3', units: 540, shops: '6 xưởng', monthly: '45 bộ/tháng', qc: '270 giờ QC', barBg: '#2767C9' },
  { year: 'Năm 4', units: 660, shops: '8 xưởng', monthly: '55 bộ/tháng', qc: '330 giờ QC', barBg: '#1D5EC4' },
];

const KR_CARDS = [
  {
    code: 'KR1',
    title: 'Vật chất',
    sub: 'BÀN KIỂM THỬ & LAB',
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
    items: [
      { head: '4 thành viên kỹ thuật', body: 'R&D, AI/firmware, QC, sản xuất' },
      { head: '3 thành viên BMC', body: 'Thị trường, bán hàng, hậu mãi' },
      { head: 'Mở rộng theo nhu cầu', body: 'Bổ sung nhân sự bán thời gian' },
    ],
  },
];

const CAPEX_BARS = [
  { label: 'Bàn kiểm thử & thiết bị QC', val: '14 tr', pct: 100, color: '#0F766E' },
  { label: '10 mẫu MVP & test an toàn', val: '11 tr', pct: 79, color: '#5BA595' },
  { label: 'Test Jig & 2 hộp demo', val: '5 tr', pct: 36, color: '#79B6A8' },
];

export const EngineeringOpsSection: React.FC = () => {
  const [slide, setSlide] = useState(0);
  const current = SLIDES[slide];

  return (
    <section id="ka-kr" className="pitch-scene bg-[#FAF7F2] py-14 sm:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        {/* Top Context & 4-Slide Switcher */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <Eyebrow
              text={`KHỐI 6–7 · KA & KR · NGUYỄN QUANG TRƯỜNG · ${current.block}`}
              accent="teal"
            />
            <div className="flex flex-wrap items-center gap-2">
              {SLIDES.map((s) => {
                const active = slide === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlide(s.id)}
                    className={`px-3 py-1.5 rounded-[6px] border-2 text-xs font-bold cursor-pointer transition-all inline-flex items-center gap-1.5 ${
                      active
                        ? 'bg-[#111827] text-white border-[#111827] shadow-[3px_3px_0px_#0D9488]'
                        : 'bg-white text-slate-700 border-[#111827]/30 hover:border-[#111827]'
                    }`}
                  >
                    <span
                      className={`font-mono-tech text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                        active ? 'bg-[#F5B82E] text-[#111827]' : 'bg-slate-100 text-slate-600'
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

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSlide((s) => Math.max(0, s - 1))}
              disabled={slide === 0}
              className="px-2.5 py-1.5 rounded-[5px] border-2 border-[#111827] bg-white hover:bg-slate-100 disabled:opacity-35 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              aria-label="Slide trước"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Trước</span>
            </button>
            <span className="font-mono-tech text-xs font-extrabold px-2.5 py-1.5 rounded-[5px] bg-[#111827] text-[#F5B82E]">
              {slide + 1} / 4
            </span>
            <button
              type="button"
              onClick={() => setSlide((s) => Math.min(SLIDES.length - 1, s + 1))}
              disabled={slide === SLIDES.length - 1}
              className="px-2.5 py-1.5 rounded-[5px] border-2 border-[#111827] bg-white hover:bg-slate-100 disabled:opacity-35 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              aria-label="Slide tiếp"
            >
              <span>Tiếp</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Unified Slide Canvas Card (no bottom source line as requested) */}
        <div className="tactile-card overflow-hidden bg-[#F8FAFC]">
          {/* Dark Navy Slide Top Bar */}
          <div className="bg-[#0F2038] text-white px-5 py-2.5 flex items-center justify-between text-[11px] font-mono-tech font-bold tracking-wider">
            <span>SMARTBMS-AI / BMC</span>
            <span className="text-[#93C5FD]">{current.block}</span>
          </div>

          {/* ============================================================== */}
          {/* SLIDE 1/4: KA — Từ nguyên mẫu PBL5 đến MVP thương mại           */}
          {/* ============================================================== */}
          {slide === 0 && (
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F2038] leading-tight">
                  Từ nguyên mẫu PBL5 đến MVP thương mại
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-1">
                  R&amp;D phần cứng, firmware và AI &nbsp;|&nbsp; Kiểm thử theo từng cổng nghiệm thu
                </p>
              </div>

              {/* 4-Step Development Roadmap */}
              <div className="space-y-2.5">
                <div className="font-mono-tech text-xs font-extrabold text-[#1D5EC4] tracking-wider uppercase">
                  LỘ TRÌNH PHÁT TRIỂN
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {RD_ROADMAP.map((st, idx) => (
                    <div
                      key={st.num}
                      className={`relative rounded-[10px] border-2 p-4 flex flex-col justify-between gap-3 ${
                        st.highlight
                          ? 'bg-[#EAF3FF] border-[#BFDBFE]'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      {idx < RD_ROADMAP.length - 1 && (
                        <ChevronRight
                          aria-hidden="true"
                          className="hidden lg:block w-5 h-5 text-[#1D5EC4] absolute -right-4 top-1/2 -translate-y-1/2 z-10"
                        />
                      )}
                      <div className="space-y-1">
                        <div className="font-mono-tech text-xs font-extrabold text-[#1D5EC4]">
                          {st.num}
                        </div>
                        <div className="font-display font-extrabold text-xl text-[#0F2038]">
                          {st.title}
                        </div>
                        <p className="text-sm text-slate-700 leading-snug">{st.desc}</p>
                      </div>
                      <div className="font-semibold text-xs text-[#1D5EC4]">{st.tag}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Split: PBL5 Measurement Criteria + 48V-40A Safety Gate */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between gap-3">
                  <div className="font-mono-tech text-xs font-extrabold text-[#1D5EC4] tracking-wider uppercase">
                    TIÊU CHÍ ĐO LƯỜNG PBL5
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { val: '≤ 2,5%', label: 'Điện áp' },
                      { val: '≤ 3%', label: 'Dòng điện' },
                      { val: '≤ 2°C', label: 'Nhiệt độ' },
                    ].map((m) => (
                      <div
                        key={m.label}
                        className="bg-white border border-slate-200 rounded-[10px] p-4 space-y-1"
                      >
                        <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#1D5EC4]">
                          {m.val}
                        </div>
                        <div className="text-sm text-slate-600">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-slate-600">
                    Đối chiếu SoC/SoH và phát hiện bất thường bằng dữ liệu kiểm thử.
                  </p>
                </div>

                <div className="lg:col-span-5 bg-[#0F2038] text-white rounded-[10px] p-6 flex flex-col justify-center gap-3">
                  <div className="font-mono-tech text-xs font-extrabold text-[#93C5FD] tracking-wider uppercase">
                    CỔNG AN TOÀN 48V–40A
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
          {/* SLIDE 2/4: KA — Gia công theo lô, giữ QC trong nội bộ          */}
          {/* ============================================================== */}
          {slide === 1 && (
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F2038] leading-tight">
                  Gia công theo lô, giữ QC trong nội bộ
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-1">
                  Fabless-lite giúp giảm đầu tư máy móc và giữ quyền kiểm soát chất lượng.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
                {/* Left: 5 Production Process Rows + 3 Dark KPI Tiles */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="font-mono-tech text-xs font-extrabold text-[#1D5EC4] tracking-wider uppercase">
                      QUY TRÌNH SẢN XUẤT
                    </div>
                    <div className="space-y-2">
                      {PROD_STEPS.map((st) => (
                        <div
                          key={st.num}
                          className={`rounded-[8px] px-4 py-3 border flex items-center justify-between gap-3 ${
                            st.focus
                              ? 'bg-[#EAF3FF] border-[#93C5FD]'
                              : 'bg-white border-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="font-mono-tech text-xs font-extrabold text-[#1D5EC4]">
                              {st.num}
                            </span>
                            <span
                              className={`text-sm ${
                                st.focus ? 'font-extrabold text-[#0F2038]' : 'font-semibold text-[#0F2038]'
                              }`}
                            >
                              {st.label}
                            </span>
                          </div>
                          <span
                            className={`text-xs font-bold shrink-0 ${
                              st.external ? 'text-[#B45309]' : 'text-[#0F766E]'
                            }`}
                          >
                            {st.owner}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3 Dark Navy Stat Tiles */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { val: '50–150', sub: 'bộ/lô' },
                      { val: '55.000 đ', sub: 'PCBA/bộ' },
                      { val: '30.000 đ', sub: 'QC/bộ' },
                    ].map((tile) => (
                      <div
                        key={tile.sub}
                        className="bg-[#0F2038] text-white rounded-[8px] py-3.5 px-2 text-center"
                      >
                        <div className="font-display font-extrabold text-base sm:text-lg text-white">
                          {tile.val}
                        </div>
                        <div className="text-xs text-slate-300 mt-0.5">{tile.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: 4-Year Production & QC Bar Chart */}
                <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-[10px] p-5 space-y-4">
                  <div>
                    <div className="font-mono-tech text-xs font-extrabold text-[#1D5EC4] tracking-wider uppercase">
                      LỘ TRÌNH 4 NĂM
                    </div>
                    <div className="text-sm text-slate-600 mt-0.5">
                      Sản lượng tiêu thụ dự kiến (bộ/năm)
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-3 sm:gap-5 items-end pt-2">
                    {YEAR_RAMP.map((row) => {
                      const heightPx = Math.round((row.units / 660) * 165);
                      return (
                        <div key={row.year} className="flex flex-col items-center text-center">
                          <div className="font-display font-extrabold text-base sm:text-lg text-[#1D5EC4] mb-1.5">
                            {row.units}
                          </div>
                          <div className="w-full h-[170px] flex items-end justify-center border-b border-slate-200">
                            <div
                              className="w-4/5 rounded-t-[4px] transition-all"
                              style={{ height: `${heightPx}px`, backgroundColor: row.barBg }}
                            />
                          </div>
                          <div className="pt-2.5 space-y-0.5">
                            <div className="font-display font-extrabold text-sm text-[#0F2038]">
                              {row.year}
                            </div>
                            <div className="text-xs text-slate-500">{row.shops}</div>
                            <div className="text-xs text-slate-500">{row.monthly}</div>
                            <div className="text-xs font-extrabold text-[#1D5EC4] pt-0.5">
                              {row.qc}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="text-center text-xs text-slate-500 pt-1">
                    QC 30 phút/bộ &nbsp;•&nbsp; Bậc định phí 2 từ năm 3
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* SLIDE 3/4: KR — Nguồn lực kỹ thuật và đội ngũ                   */}
          {/* ============================================================== */}
          {slide === 2 && (
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F2038] leading-tight">
                  Nguồn lực kỹ thuật và đội ngũ
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-1">
                  Kế thừa năng lực PBL5, bổ sung nguồn lực cho sản phẩm thương mại.
                </p>
              </div>

              {/* 3 Horizontal KR Pillar Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {KR_CARDS.map((card) => (
                  <div
                    key={card.code}
                    className="bg-white border border-slate-200 rounded-[10px] p-5 space-y-4"
                  >
                    <div>
                      <div className="font-mono-tech text-xs font-extrabold text-[#0F766E]">
                        {card.code}
                      </div>
                      <div className="font-display font-extrabold text-2xl text-[#0F2038] mt-0.5">
                        {card.title}
                      </div>
                      <div className="font-mono-tech text-[11px] font-bold text-[#0F766E] tracking-wider uppercase mt-1">
                        {card.sub}
                      </div>
                    </div>

                    <div className="space-y-3 pt-1">
                      {card.items.map((it) => (
                        <div key={it.head}>
                          <div className="font-display font-bold text-sm text-[#0F2038]">
                            {it.head}
                          </div>
                          <div className="text-xs sm:text-sm text-slate-600">{it.body}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Intellectual Property Soft Teal Strip */}
              <div className="bg-[#E6F4EE] border border-[#0D9488]/25 rounded-[10px] px-5 py-4 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                <div className="font-mono-tech text-xs font-extrabold text-[#0F766E] tracking-wider uppercase">
                  SỞ HỮU TRÍ TUỆ
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#0F2038]">
                    Xác minh quyền sở hữu
                  </div>
                  <div className="text-xs text-slate-600">Nhóm / trường</div>
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#0F2038]">
                    Quản lý Git &amp; giấy phép
                  </div>
                  <div className="text-xs text-slate-600">Trước thương mại hóa</div>
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#0F2038]">
                    Đăng ký bản quyền, nhãn hiệu
                  </div>
                  <div className="text-xs text-slate-600">Dự kiến năm 1</div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* SLIDE 4/4: KR — Nguồn vốn cho từng cổng phát triển              */}
          {/* ============================================================== */}
          {slide === 3 && (
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F2038] leading-tight">
                  Nguồn vốn cho từng cổng phát triển
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-1">
                  Tài chính tinh gọn, giải ngân gắn với kiểm chứng kỹ thuật và thị trường.
                </p>
              </div>

              {/* 2 Equal Cards: Seed Capital 96.25M + Initial CAPEX 30M */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
                {/* Left: KR4 Seed Capital */}
                <div className="bg-white border border-slate-200 rounded-[10px] p-6 space-y-4">
                  <div>
                    <div className="font-mono-tech text-xs font-extrabold text-[#0F766E] tracking-wider uppercase">
                      KR4 / TỔNG VỐN MỒI
                    </div>
                    <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F2038] mt-1">
                      96,25 triệu đồng
                    </div>
                    <div className="text-sm text-slate-500 mt-0.5">
                      13,75 triệu/thành viên nếu chia đều
                    </div>
                  </div>

                  {/* Proportional 4-segment bar */}
                  <div className="h-5 w-full rounded-[3px] overflow-hidden flex">
                    <div style={{ width: '31.2%', backgroundColor: '#0F766E' }} title="CAPEX: 30,00 tr" />
                    <div style={{ width: '34.9%', backgroundColor: '#3B74AF' }} title="Bù lỗ vận hành: 33,60 tr" />
                    <div style={{ width: '25.2%', backgroundColor: '#7EA2C7' }} title="Vốn lưu động: 24,25 tr" />
                    <div style={{ width: '8.7%', backgroundColor: '#B5C0CC' }} title="Đệm thanh khoản: 8,40 tr" />
                  </div>

                  {/* 2x2 Legend */}
                  <div className="grid grid-cols-2 gap-4 pt-1">
                    {[
                      { label: 'CAPEX', val: '30,00 tr', color: '#0F766E' },
                      { label: 'Bù lỗ vận hành', val: '33,60 tr', color: '#3B74AF' },
                      { label: 'Vốn lưu động', val: '24,25 tr', color: '#7EA2C7' },
                      { label: 'Đệm thanh khoản', val: '8,40 tr', color: '#B5C0CC' },
                    ].map((it) => (
                      <div key={it.label} className="space-y-0.5">
                        <div className="flex items-center gap-1.5 text-xs text-slate-600">
                          <span
                            className="w-2.5 h-2.5 rounded-[2px] shrink-0"
                            style={{ backgroundColor: it.color }}
                          />
                          <span>{it.label}</span>
                        </div>
                        <div className="font-display font-extrabold text-lg text-[#0F2038] pl-4">
                          {it.val}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Initial CAPEX 30M */}
                <div className="bg-white border border-slate-200 rounded-[10px] p-6 space-y-5">
                  <div>
                    <div className="font-mono-tech text-xs font-extrabold text-[#0F766E] tracking-wider uppercase">
                      ĐẦU TƯ BAN ĐẦU (CAPEX)
                    </div>
                    <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F2038] mt-1">
                      30 triệu đồng
                    </div>
                  </div>

                  <div className="space-y-4">
                    {CAPEX_BARS.map((b) => (
                      <div key={b.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-[#0F2038]">{b.label}</span>
                          <span className="font-display font-extrabold text-[#0F766E]">{b.val}</span>
                        </div>
                        <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${b.pct}%`, backgroundColor: b.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dark Navy Flow Footer: KR > KA > VP */}
              <div className="bg-[#0F2038] text-white rounded-[10px] px-6 py-4 flex flex-wrap items-center justify-around gap-3 font-display font-bold text-sm sm:text-base">
                <span>KR / Nguồn lực</span>
                <ChevronRight className="w-5 h-5 text-[#79B6A8] shrink-0" />
                <span>KA / R&amp;D – QC – sản xuất</span>
                <ChevronRight className="w-5 h-5 text-[#79B6A8] shrink-0" />
                <span>VP / Giá trị cho xưởng pin</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
