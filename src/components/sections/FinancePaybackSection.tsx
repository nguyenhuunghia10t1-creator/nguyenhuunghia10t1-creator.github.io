import React, { useState } from 'react';
import {
  BarChart3,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Coins,
  Cpu,
  Gauge,
  Layers,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import { Eyebrow } from '../ui/Primitives';

const SLIDES = [
  { id: 0, badge: 'C$ · 1/6', label: 'BOM phần cứng', tag: 'BẢNG 1 · CHI PHÍ PHẦN CỨNG' },
  { id: 1, badge: 'C$ · 2/6', label: 'CAPEX & SHTT', tag: 'BẢNG 2 · ĐẦU TƯ BAN ĐẦU' },
  { id: 2, badge: 'C$ · 3/6', label: 'Định phí định kỳ', tag: 'BẢNG 3 · ĐỒNG BỘ KHỐI 5' },
  { id: 3, badge: 'C$ · 4/6', label: 'Biến phí & Vốn mồi', tag: 'GIÁ THÀNH & VỐN MỒI NĂM 1' },
  { id: 4, badge: 'C$ · 5/6', label: 'Năm 1 & Hòa vốn', tag: 'TỔNG HỢP & ĐỘ NHẠY ±20%' },
  { id: 5, badge: 'C$ · 6/6', label: 'Lean Value-Driven', tag: 'YẾU TỐ TẠO GIÁ TRỊ' },
];

interface BomRow {
  stt?: string;
  group?: string;
  rowSpan?: number;
  detail: string;
  qty: string;
  unitPrice: string;
  total: string;
}

const BOM_ROWS: BomRow[] = [
  {
    stt: '1',
    group: 'Đo lường & Bảo vệ',
    rowSpan: 2,
    detail: 'IC đo áp & bảo vệ pin độc lập 3S–16S (TI BQ76952)',
    qty: '1',
    unitPrice: '48.000',
    total: '48.000',
  },
  {
    detail: 'Mạng điện trở cân bằng & lọc tín hiệu 16 kênh cell',
    qty: '1',
    unitPrice: '20.000',
    total: '20.000',
  },
  {
    stt: '2',
    group: 'Xử lý trung tâm',
    rowSpan: 2,
    detail: 'Module vi điều khiển AI/BLE ESP32-S3-WROOM-1',
    qty: '1',
    unitPrice: '100.000',
    total: '100.000',
  },
  {
    detail: 'Mạch nguồn hạ áp Buck HV (80V → 3,3V) & bảo vệ ESD',
    qty: '1',
    unitPrice: '17.000',
    total: '17.000',
  },
  {
    stt: '3',
    group: 'Công suất & Bo mạch',
    rowSpan: 3,
    detail: 'MOSFET công suất 80V–100V nội trở thấp (< 2,5 mΩ)',
    qty: '8',
    unitPrice: '5.000',
    total: '40.000',
  },
  {
    detail: 'Điện trở Shunt hợp kim Manganin đo dòng chính xác',
    qty: '2',
    unitPrice: '8.500',
    total: '17.000',
  },
  {
    detail: 'Bo mạch PCB FR4 4 lớp đồng dày 2 oz + tụ/trở SMD',
    qty: '1',
    unitPrice: '38.000',
    total: '38.000',
  },
  {
    stt: '4',
    group: 'Vỏ – Kết nối – Cảm biến',
    rowSpan: 4,
    detail: 'Vỏ nhôm CNC tản nhiệt 85×60×14 mm + keo IP65',
    qty: '1',
    unitPrice: '65.000',
    total: '65.000',
  },
  {
    detail: 'Dây nguồn silicon chịu nhiệt AWG10 bấm sẵn cốt đồng',
    qty: '2',
    unitPrice: '9.000',
    total: '18.000',
  },
  {
    detail: 'Bộ giắc dây cân bằng 17 chân khóa chống cắm ngược',
    qty: '1',
    unitPrice: '13.000',
    total: '13.000',
  },
  {
    detail: 'Đầu dò cảm biến nhiệt độ NTC 10kΩ gắn tâm khối pin',
    qty: '3',
    unitPrice: '3.000',
    total: '9.000',
  },
  {
    stt: '5',
    group: 'Hao hụt',
    rowSpan: 1,
    detail: 'Dự phòng hao hụt gắp máy SMT & lỗi bo (~3,12%)',
    qty: '1',
    unitPrice: '12.000',
    total: '12.000',
  },
];

const CAPEX_ROWS = [
  {
    item: 'Bàn kiểm thử xuất xưởng (QC)',
    desc: 'Tải giả điện tử DC 60V–60A, nguồn lập trình 80V–20A, máy đo nội trở 4 dây đối chứng (phân bổ 3 năm: 4,67 triệu/năm).',
    cost: '14,0 triệu',
  },
  {
    item: 'Thiết bị nguyên mẫu (MVP)',
    desc: 'Chế tạo lô 10 bộ nguyên mẫu SmartBMS Core 48V–40A vỏ nhôm 85×60×14 mm & vật tư test ngắn mạch/quá nhiệt (2,67 triệu/năm).',
    cost: '8,0 triệu',
  },
  {
    item: 'Kiểm định độc lập (QUATEST 2)',
    desc: 'Đo kiểm thử nghiệm an toàn điện – nhiệt độc lập tham chiếu QCVN 31:2026/BXD tại QUATEST 2 Đà Nẵng (1,00 triệu/năm).',
    cost: '3,0 triệu',
  },
  {
    item: 'Đăng ký sở hữu trí tuệ (SHTT)',
    desc: 'Quyền tác giả phần mềm SmartBMS App & Firmware (0,6 tr – TT 211/2016) và Nhãn hiệu nhóm 09 tại Cục SHTT (1,2 tr – TT 263/2016).',
    cost: '1,8 triệu',
  },
  {
    item: 'Gá kiểm tra nhanh, demo & nhãn',
    desc: 'Gá test kim pogo 16S (Test Jig), 02 bộ hộp trình diễn On-bench Demo Kit, thiết kế hộp ESD, tem QR & hướng dẫn (1,07 triệu/năm).',
    cost: '3,2 triệu',
  },
];

const RECURRING_ROWS = [
  {
    category: 'Nhân sự kỹ thuật',
    rowSpan: 2,
    role: '1 kỹ sư nhúng (Embedded & kiểm soát QC)',
    monthly: '10.000.000',
    year1: '120.000.000',
    note: 'Lương cố định',
    highlight: 'teal' as const,
  },
  {
    role: '1 nhân viên kỹ thuật (bảo hành & hỗ trợ 24–48h)',
    monthly: '50.000 × Q',
    year1: '18.500.000',
    note: '50k/sp (370 sp)',
    highlight: 'amber' as const,
  },
  {
    category: 'Kinh doanh & CSKH',
    rowSpan: 1,
    role: '1 nhân viên kinh doanh & chăm sóc khách hàng',
    monthly: '8.000.000',
    year1: '96.000.000',
    note: 'Lương cố định',
    highlight: 'teal' as const,
  },
  {
    category: 'Cơ sở vật chất',
    rowSpan: 1,
    role: 'Thuê xưởng / phòng kỹ thuật (30 m², Hòa Khánh)',
    monthly: '3.500.000',
    year1: '42.000.000',
    note: 'Gồm điện, nước',
    highlight: 'teal' as const,
  },
  {
    category: 'Cloud VPS + storage',
    rowSpan: 1,
    role: 'Lưu trữ hồ sơ bảo hành QR & biên bản Event Log',
    monthly: '270.000',
    year1: '3.240.000',
    note: 'Thuê',
    highlight: 'none' as const,
  },
  {
    category: 'Phần mềm',
    rowSpan: 1,
    role: 'Kho ứng dụng App (215k), Domain .vn, SSL (30k)',
    monthly: '245.000',
    year1: '2.940.000',
    note: 'Thuê',
    highlight: 'none' as const,
  },
  {
    category: 'Bảo mật & Liên lạc',
    rowSpan: 1,
    role: 'Cloudflare DNS & Hotline kỹ thuật Zalo B2B',
    monthly: '85.000',
    year1: '1.020.000',
    note: 'Thuê',
    highlight: 'none' as const,
  },
];

const YEAR1_MONTHS = [
  { m: 1, qty: 18, rev: '16.200.000', cost: '30.146.000', diff: '−13.946.000' },
  { m: 2, qty: 20, rev: '18.000.000', cost: '31.040.000', diff: '−13.040.000' },
  { m: 3, qty: 22, rev: '19.800.000', cost: '31.934.000', diff: '−12.134.000' },
  { m: 4, qty: 24, rev: '21.600.000', cost: '32.828.000', diff: '−11.228.000' },
  { m: 5, qty: 26, rev: '23.400.000', cost: '33.722.000', diff: '−10.322.000' },
  { m: 6, qty: 30, rev: '27.000.000', cost: '35.510.000', diff: '−8.510.000' },
  { m: 7, qty: 34, rev: '30.600.000', cost: '37.298.000', diff: '−6.698.000' },
  { m: 8, qty: 37, rev: '33.300.000', cost: '38.639.000', diff: '−5.339.000' },
  { m: 9, qty: 39, rev: '35.100.000', cost: '39.533.000', diff: '−4.433.000' },
  { m: 10, qty: 40, rev: '36.000.000', cost: '39.980.000', diff: '−3.980.000' },
  { m: 11, qty: 40, rev: '36.000.000', cost: '39.980.000', diff: '−3.980.000' },
  { m: 12, qty: 40, rev: '36.000.000', cost: '39.980.000', diff: '−3.980.000' },
];

const SENSITIVITY_ROWS = [
  { scenario: 'CP SX −20% (317,6k)', cm: '532,4k', bep: '42 sp/th', tone: 'good' as const },
  { scenario: 'Cơ sở (900k / 397k)', cm: '453,0k', bep: '49 sp/th', tone: 'base' as const },
  { scenario: 'CP SX +20% (476,4k)', cm: '373,6k', bep: '60 sp/th', tone: 'warn' as const },
  { scenario: 'Giá giảm −10% (810k)', cm: '363,0k', bep: '61 sp/th', tone: 'warn' as const },
];

const VALUE_DRIVERS = [
  {
    title: 'An toàn độc lập (68k/bộ)',
    desc: 'Ưu tiên cụm IC bảo vệ phần cứng TI BQ76952 (48k) + mạch cân bằng (20k) tách rời AI & đo kiểm QUATEST 2 (3,0 tr).',
    icon: ShieldCheck,
    accent: '#0D9488',
    badgeBg: 'bg-[#CCFBF1] text-[#0F766E]',
    shadow: 'shadow-[4px_4px_0px_#0D9488]',
  },
  {
    title: 'AI thông minh & SHTT (1,8 tr)',
    desc: "Vi điều khiển ESP32-S3 (100k) ước lượng SOC/SOH chống 'pin ảo' LFP; đăng ký bản quyền App/Nhãn hiệu & dùng OSS = 0đ.",
    icon: Cpu,
    accent: '#E85D3F',
    badgeBg: 'bg-[#FFEDD5] text-[#C2410C]',
    shadow: 'shadow-[4px_4px_0px_#E85D3F]',
  },
  {
    title: 'Kiểm thử QC 100% (14,0 tr)',
    desc: 'Đầu tư bàn test tải giả 60V–60A & máy đo nội trở 4 dây, kiểm định xuất xưởng 100% bo mạch trước khi bàn giao.',
    icon: Gauge,
    accent: '#0D9488',
    badgeBg: 'bg-[#CCFBF1] text-[#0F766E]',
    shadow: 'shadow-[4px_4px_0px_#0D9488]',
  },
  {
    title: 'Bảo hành linh hoạt (50k/sp)',
    desc: 'Trả công kỹ thuật theo sản lượng thực tế; cam kết 1 đổi 1 trong 7 ngày, sửa miễn phí 3 tháng kèm Event Log minh bạch.',
    icon: RefreshCw,
    accent: '#D97706',
    badgeBg: 'bg-[#FEF3C7] text-[#B45309]',
    shadow: 'shadow-[4px_4px_0px_#F5B82E]',
  },
  {
    title: 'Định phí tinh gọn (22,1 tr/th)',
    desc: 'Duy trì 2 vị trí cốt lõi (Kỹ sư nhúng 10 tr, Kinh doanh 8 tr), xưởng 3,5 tr & hạ tầng 0,6 tr — vốn mồi 169,54 tr.',
    icon: Users,
    accent: '#111827',
    badgeBg: 'bg-slate-200 text-[#111827]',
    shadow: 'shadow-[4px_4px_0px_#111827]',
  },
  {
    title: 'Tính kinh tế theo quy mô',
    desc: 'Biên đảm phí 50,33% (453k/bộ); lên 80 bộ/tháng hạ giá thành từ 897k còn 734k/bộ; đặt lô lớn giảm BOM 20%.',
    icon: TrendingUp,
    accent: '#0D9488',
    badgeBg: 'bg-[#CCFBF1] text-[#0F766E]',
    shadow: 'shadow-[4px_4px_0px_#0D9488]',
  },
];

/** Exact Break-Even SVG Chart matching Khoa's Slide 5/6 (Q = 0..100, Y = 0..100 tr) */
const BreakEvenChart: React.FC = () => {
  // Compact 380x130 plot box so Slide 5/6 fits cleanly in one 1536x864 viewport
  const x0 = 34;
  const x1 = 362;
  const y0 = 106; // Y = 0 tr
  const y1 = 12; // Y = 100 tr

  const mapX = (q: number) => x0 + (q / 100) * (x1 - x0);
  const mapY = (tr: number) => y0 - (tr / 100) * (y0 - y1);

  const ticksX = [0, 25, 50, 75, 100];
  const ticksY = [0, 20, 40, 60, 80, 100];

  const revPts = ticksX.map((q) => ({ q, val: q * 0.9 }));
  const costPts = ticksX.map((q) => ({ q, val: 22.1 + q * 0.447 }));

  // Exact intersection: 0.9*Q = 22.1 + 0.447*Q => Q = 48.786, Y = 43.907
  const bepX = mapX(48.786);
  const bepY = mapY(43.907);

  const revPolyline = revPts.map((p) => `${mapX(p.q).toFixed(1)},${mapY(p.val).toFixed(1)}`).join(' ');
  const costPolyline = costPts
    .map((p) => `${mapX(p.q).toFixed(1)},${mapY(p.val).toFixed(1)}`)
    .join(' ');

  return (
    <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] px-3 py-2 space-y-1">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-display font-extrabold text-[11.5px] text-[#111827]">
          Đồ thị hòa vốn (triệu đ / tháng)
        </div>
        <div className="flex items-center gap-3 text-[10px] font-bold">
          <span className="inline-flex items-center gap-1.5 text-[#0F766E]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0D9488] border border-[#111827]" />
            <span>Doanh thu (tr)</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#C2410C]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E85D3F] border border-[#111827]" />
            <span>Tổng chi phí (tr)</span>
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 380 128"
        className="w-full h-auto block"
        role="img"
        aria-label="Đồ thị hòa vốn hàng tháng: Doanh thu và Tổng chi phí giao nhau tại 49 sản phẩm/tháng"
      >
        {/* Shaded profit region right of break-even */}
        <polygon
          points={`${bepX.toFixed(1)},${bepY.toFixed(1)} ${mapX(100).toFixed(1)},${mapY(90).toFixed(1)} ${mapX(100).toFixed(1)},${mapY(66.8).toFixed(1)}`}
          fill="#CCFBF1"
          fillOpacity="0.65"
        />

        {/* Horizontal gridlines + Y labels */}
        {ticksY.map((val) => {
          const y = mapY(val);
          return (
            <g key={val}>
              <line
                x1={x0}
                y1={y}
                x2={x1}
                y2={y}
                stroke={val === 0 ? '#111827' : '#CBD5E1'}
                strokeWidth={val === 0 ? 1.5 : 1}
                strokeDasharray={val === 0 ? undefined : '3 3'}
              />
              <text
                x={x0 - 6}
                y={y + 3}
                textAnchor="end"
                fontSize="9"
                fontWeight="700"
                fill="#475569"
                fontFamily="JetBrains Mono, monospace"
              >
                {val}
              </text>
            </g>
          );
        })}

        {/* X axis ticks */}
        {ticksX.map((q) => {
          const x = mapX(q);
          return (
            <text
              key={q}
              x={x}
              y={y0 + 14}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#475569"
              fontFamily="JetBrains Mono, monospace"
            >
              {q.toFixed(1)}
            </text>
          );
        })}

        {/* Vertical dashed BEP marker */}
        <line
          x1={bepX}
          y1={bepY}
          x2={bepX}
          y2={y0}
          stroke="#D97706"
          strokeWidth="1.4"
          strokeDasharray="3 2.5"
        />

        {/* Revenue & Total Cost lines */}
        <polyline fill="none" stroke="#0D9488" strokeWidth="2.4" points={revPolyline} />
        <polyline fill="none" stroke="#E85D3F" strokeWidth="2.4" points={costPolyline} />

        {/* Data dots */}
        {revPts.map((p) => (
          <circle
            key={`rev-${p.q}`}
            cx={mapX(p.q)}
            cy={mapY(p.val)}
            r="2.8"
            fill="#0D9488"
            stroke="#FFFFFF"
            strokeWidth="1"
          />
        ))}
        {costPts.map((p) => (
          <circle
            key={`cost-${p.q}`}
            cx={mapX(p.q)}
            cy={mapY(p.val)}
            r="2.8"
            fill="#E85D3F"
            stroke="#FFFFFF"
            strokeWidth="1"
          />
        ))}

        {/* Highlighted Break-Even intersection */}
        <circle cx={bepX} cy={bepY} r="5" fill="#F5B82E" stroke="#111827" strokeWidth="1.8" />
        <rect x={bepX - 40} y={bepY - 24} width="80" height="16" rx="4" fill="#111827" />
        <text
          x={bepX}
          y={bepY - 13}
          textAnchor="middle"
          fontSize="8.8"
          fontWeight="800"
          fill="#F5B82E"
          fontFamily="JetBrains Mono, monospace"
        >
          Q₀ = 49 sp
        </text>
      </svg>
    </div>
  );
};

export const FinancePaybackSection: React.FC = () => {
  const [slide, setSlide] = useState(0);
  const current = SLIDES[slide];

  return (
    <section id="cost" className="pitch-scene bg-[#111827] text-white py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {/* Top Header + Single-Row Controls + 6 Tactile Tabs */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Eyebrow
              text={`KHỐI 9 · C$ · ĐOÀN ANH KHOA · CƠ CẤU CHI PHÍ ĐỊNH HƯỚNG GIÁ TRỊ TINH GỌN (LEAN VALUE-DRIVEN)`}
              dark
              accent="coral"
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

          {/* 6 Tactile Tabs */}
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

        {/* Crisp Tactile Slide Canvas Floating on Dark Charcoal Band (Zero "Nguồn:" footers) */}
        <div className="bg-white text-[#111827] border-2 border-white rounded-[8px] shadow-[6px_6px_0px_#0D9488] overflow-hidden">
          {/* ============================================================== */}
          {/* SLIDE 1/6: Chi phí sản xuất mỗi đơn vị sản phẩm phần cứng (BOM) */}
          {/* ============================================================== */}
          {slide === 0 && (
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-xl sm:text-[26px] text-[#111827] leading-tight">
                    Chi phí sản xuất mỗi đơn vị{' '}
                    <span className="amber-highlight">sản phẩm phần cứng</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Cơ cấu BOM chi tiết 5 nhóm linh kiện &amp; dự phòng hao hụt sản xuất
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#FEF3C7] text-[#B45309] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <Layers className="w-3.5 h-3.5" />
                  {current.tag}
                </span>
              </div>

              <div className="overflow-x-auto rounded-[7px] border-2 border-[#111827]">
                <table className="w-full min-w-[700px] border-collapse text-xs sm:text-[13px]">
                  <thead>
                    <tr className="bg-[#111827] text-white font-display font-bold text-left">
                      <th className="py-2.5 px-2.5 text-center w-11 border-r border-slate-700">STT</th>
                      <th className="py-2.5 px-3 w-40 border-r border-slate-700">Nhóm chi phí</th>
                      <th className="py-2.5 px-3 border-r border-slate-700">Chi tiết</th>
                      <th className="py-2.5 px-2.5 text-center w-12 border-r border-slate-700">SL</th>
                      <th className="py-2.5 px-3 text-right w-28 border-r border-slate-700">
                        Đơn giá (VND)
                      </th>
                      <th className="py-2.5 px-3 text-right w-28">Chi phí (VND)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {BOM_ROWS.map((row, idx) => (
                      <tr key={row.detail} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF7F2]'}>
                        {row.stt && (
                          <td
                            rowSpan={row.rowSpan}
                            className="py-2 px-2.5 text-center font-mono-tech font-extrabold text-[#111827] bg-[#FAF7F2] border-r border-slate-200 align-middle"
                          >
                            {row.stt}
                          </td>
                        )}
                        {row.group && (
                          <td
                            rowSpan={row.rowSpan}
                            className="py-2 px-3 font-display font-bold text-[#0F766E] bg-[#FAF7F2] border-r border-slate-200 align-middle"
                          >
                            {row.group}
                          </td>
                        )}
                        <td className="py-1.5 px-3 text-slate-800 border-r border-slate-200">
                          {row.detail}
                        </td>
                        <td className="py-1.5 px-2.5 text-center font-mono-tech font-semibold text-slate-700 border-r border-slate-200">
                          {row.qty}
                        </td>
                        <td className="py-1.5 px-3 text-right font-mono-tech text-slate-700 border-r border-slate-200">
                          {row.unitPrice}
                        </td>
                        <td className="py-1.5 px-3 text-right font-mono-tech font-bold text-[#111827]">
                          {row.total}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-[#E8F3EC] border-t-2 border-[#111827] font-display font-extrabold text-[#111827]">
                      <td className="py-2.5 px-2.5 text-center font-mono-tech border-r border-[#111827]/20">
                        6
                      </td>
                      <td colSpan={4} className="py-2.5 px-3 text-sm border-r border-[#111827]/20">
                        Tổng chi phí sản xuất mỗi sản phẩm phần cứng (BOM)
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tech text-base text-[#0F766E]">
                        397.000
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* SLIDE 2/6: Chi phí cố định đầu tư một lần (CAPEX & SHTT)       */}
          {/* ============================================================== */}
          {slide === 1 && (
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-xl sm:text-[26px] text-[#111827] leading-tight">
                    Chi phí cố định đầu tư một lần{' '}
                    <span className="amber-highlight">(CAPEX &amp; SHTT)</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Tổng đầu tư ban đầu 30,0 triệu đồng — phân bổ đều 3 năm và tận dụng đòn bẩy Lab ĐHBK
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#E8F3EC] text-[#0F766E] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <Coins className="w-3.5 h-3.5" />
                  {current.tag}
                </span>
              </div>

              <div className="overflow-x-auto rounded-[7px] border-2 border-[#111827]">
                <table className="w-full min-w-[680px] border-collapse text-xs sm:text-[13px]">
                  <thead>
                    <tr className="bg-[#111827] text-white font-display font-bold text-left">
                      <th className="py-2.5 px-3.5 w-52 border-r border-slate-700">Hạng mục</th>
                      <th className="py-2.5 px-3.5 border-r border-slate-700">
                        Mô tả chi tiết &amp; mức phân bổ
                      </th>
                      <th className="py-2.5 px-3.5 text-right w-32">Chi phí (ước tính)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {CAPEX_ROWS.map((row, idx) => (
                      <tr key={row.item} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF7F2]'}>
                        <td className="py-2.5 px-3.5 font-display font-bold text-[#111827] border-r border-slate-200 align-top">
                          {row.item}
                        </td>
                        <td className="py-2.5 px-3.5 text-slate-700 leading-snug border-r border-slate-200">
                          {row.desc}
                        </td>
                        <td className="py-2.5 px-3.5 text-right font-mono-tech font-extrabold text-[#0F766E] whitespace-nowrap align-top">
                          {row.cost}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-[#FEF3C7] border-t-2 border-[#111827]">
                      <td className="py-2.5 px-3.5 font-display font-extrabold text-[#111827] border-r border-[#111827]/20">
                        Tổng đầu tư ban đầu (CAPEX):
                      </td>
                      <td className="py-2.5 px-3.5 font-semibold text-[#111827] border-r border-[#111827]/20">
                        Phân bổ kế toán đều 3 năm: 10,0 triệu/năm (~833.333 đ/tháng – không tính trùng vào định phí tháng)
                      </td>
                      <td className="py-2.5 px-3.5 text-right font-mono-tech font-extrabold text-base text-[#B45309] whitespace-nowrap">
                        30,0 triệu
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#111827] p-4 space-y-1.5">
                  <div className="font-mono-tech text-xs font-extrabold text-[#E85D3F] uppercase tracking-wider">
                    KHẤU HAO / PHÂN BỔ KHÔNG TÍNH TRÙNG
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Phân bổ đều 36 tháng = <strong>10,0 triệu/năm (~833.333 đ/tháng)</strong> theo TT
                    96/2015/TT-BTC; chỉ cộng khi tính điểm hòa vốn kế toán (<strong>51 sp/tháng</strong>).
                  </p>
                </div>

                <div className="bg-[#E8F3EC] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#0D9488] p-4 space-y-1.5">
                  <div className="font-mono-tech text-xs font-extrabold text-[#0F766E] uppercase tracking-wider">
                    ĐÒN BẨY PHÒNG LAB &amp; MÃ NGUỒN MỞ = 0 ĐỒNG
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                    Mượn oscilloscope &amp; camera nhiệt Lab ĐHBK; dùng ngăn xếp OSS thương mại hợp
                    pháp (ESP-IDF Apache 2.0, Flutter BSD, PyTorch BSD, dữ liệu CC BY 4.0).
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* SLIDE 3/6: Chi phí cố định định kỳ (Đồng bộ Khối 5)            */}
          {/* ============================================================== */}
          {slide === 2 && (
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-xl sm:text-[26px] text-[#111827] leading-tight">
                    Chi phí cố định định kỳ{' '}
                    <span className="amber-highlight">(Đồng bộ Khối 5)</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Giữ định phí cứng ở mức 22,10 triệu/tháng và trả công kỹ thuật theo sản lượng thực tế
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#E8F3EC] text-[#0F766E] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <Wallet className="w-3.5 h-3.5" />
                  {current.tag}
                </span>
              </div>

              <div className="overflow-x-auto rounded-[7px] border-2 border-[#111827]">
                <table className="w-full min-w-[700px] border-collapse text-xs sm:text-[13px]">
                  <thead>
                    <tr className="bg-[#111827] text-white font-display font-bold text-left">
                      <th className="py-2.5 px-3.5 w-44 border-r border-slate-700">Hạng mục</th>
                      <th className="py-2.5 px-3.5 border-r border-slate-700">Vị trí / Vai trò</th>
                      <th className="py-2.5 px-3 text-right w-32 border-r border-slate-700">
                        Chi phí/tháng (VND)
                      </th>
                      <th className="py-2.5 px-3 text-right w-32 border-r border-slate-700">
                        Chi phí năm 1 (VND)
                      </th>
                      <th className="py-2.5 px-3 w-36">Ghi chú</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {RECURRING_ROWS.map((row, idx) => (
                      <tr key={row.role} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF7F2]'}>
                        {row.category && (
                          <td
                            rowSpan={row.rowSpan}
                            className="py-2 px-3.5 font-display font-bold text-[#111827] bg-[#FAF7F2] border-r border-slate-200 align-middle"
                          >
                            {row.category}
                          </td>
                        )}
                        <td className="py-2 px-3.5 text-slate-800 border-r border-slate-200">
                          {row.role}
                        </td>
                        <td
                          className={`py-2 px-3 text-right font-mono-tech font-bold border-r border-slate-200 whitespace-nowrap ${
                            row.highlight === 'amber'
                              ? 'text-[#0F766E]'
                              : row.highlight === 'teal'
                                ? 'text-[#E85D3F]'
                                : 'text-slate-700'
                          }`}
                        >
                          {row.monthly}
                        </td>
                        <td
                          className={`py-2 px-3 text-right font-mono-tech font-bold border-r border-slate-200 whitespace-nowrap ${
                            row.highlight === 'amber' ? 'text-[#0F766E]' : 'text-[#111827]'
                          }`}
                        >
                          {row.year1}
                        </td>
                        <td className="py-2 px-3 text-slate-600">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-[#FAF7F2] border-t-2 border-[#111827] font-display font-extrabold text-[#111827]">
                      <td colSpan={2} className="py-2.5 px-3.5 border-r border-slate-300">
                        Tổng chi phí cố định (F = 22,10 triệu/tháng)
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tech text-[#111827] border-r border-slate-300">
                        22.100.000
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tech text-[#111827] border-r border-slate-300">
                        265.200.000
                      </td>
                      <td className="py-2.5 px-3 font-mono-tech text-xs text-[#0F766E]">
                        66,30 tr/quý
                      </td>
                    </tr>
                    <tr className="bg-[#E8F3EC] border-t border-[#111827] font-display font-extrabold text-[#111827]">
                      <td className="py-2.5 px-3.5 border-r border-[#111827]/20">
                        Tổng chi phí định kỳ
                      </td>
                      <td className="py-2.5 px-3.5 border-r border-[#111827]/20">
                        Gồm công kỹ thuật theo SP (370 sp)
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tech text-[#0F766E] border-r border-[#111827]/20 whitespace-nowrap">
                        22,1 tr + 50k×Q
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-tech text-base text-[#0F766E] border-r border-[#111827]/20">
                        283.700.000
                      </td>
                      <td className="py-2.5 px-3" />
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#F5B82E] px-4 py-3 text-xs sm:text-sm text-slate-800 leading-relaxed">
                Trả công kỹ thuật theo sản lượng (<strong>50.000 đ/sp</strong>) giúp giữ định phí
                cứng ở mức <strong>22,10 triệu/tháng (265,20 triệu/năm)</strong> — giảm áp lực dòng
                tiền giai đoạn đầu mà vẫn bảo đảm hỗ trợ 24–48h (<em>Q</em> là sản lượng tháng; Năm
                1 = <strong>370 sp</strong>).
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* SLIDE 4/6: Chi phí biến đổi, giá thành 1 SP & vốn mồi Năm 1    */}
          {/* ============================================================== */}
          {slide === 3 && (
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-xl sm:text-[26px] text-[#111827] leading-tight">
                    Chi phí biến đổi, giá thành 1 SP &amp;{' '}
                    <span className="amber-highlight">vốn mồi Năm 1</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Đồng bộ giá sỉ B2B thuần P = 900.000 đ/bộ (chưa VAT) — biên đảm phí đạt 50,33%
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#FEF3C7] text-[#B45309] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <Calculator className="w-3.5 h-3.5" />
                  {current.tag}
                </span>
              </div>

              {/* Variable Cost Table */}
              <div className="overflow-x-auto rounded-[7px] border-2 border-[#111827]">
                <table className="w-full min-w-[640px] border-collapse text-xs sm:text-[13px]">
                  <thead>
                    <tr className="bg-[#111827] text-white font-display font-bold text-left">
                      <th className="py-2 px-3.5 w-60 border-r border-slate-700">Hạng mục</th>
                      <th className="py-2 px-3.5 w-56 border-r border-slate-700">Cách tính</th>
                      <th className="py-2 px-3.5">Ghi chú</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr className="bg-white">
                      <td className="py-2 px-3.5 font-display font-bold text-[#111827] border-r border-slate-200">
                        Chi phí sản xuất phần cứng (BOM)
                      </td>
                      <td className="py-2 px-3.5 font-mono-tech font-extrabold text-[#0F766E] border-r border-slate-200 whitespace-nowrap">
                        397.000 đ / 1 sản phẩm
                      </td>
                      <td className="py-2 px-3.5 text-slate-700">
                        Theo Bảng 1 (IC BQ76952, ESP32-S3, vỏ nhôm IP65, hao hụt ~3,12%)
                      </td>
                    </tr>
                    <tr className="bg-[#FAF7F2]">
                      <td className="py-2 px-3.5 font-display font-bold text-[#111827] border-r border-slate-200">
                        Tiền công kỹ thuật &amp; bảo hành
                      </td>
                      <td className="py-2 px-3.5 font-mono-tech font-extrabold text-[#0F766E] border-r border-slate-200 whitespace-nowrap">
                        50.000 đ / 1 sản phẩm
                      </td>
                      <td className="py-2 px-3.5 text-slate-700">
                        Nhân viên kỹ thuật lắp test QC, hỗ trợ &amp; bảo hành 24–48h (Bảng 3)
                      </td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr className="bg-[#E8F3EC] border-t-2 border-[#111827] font-display font-extrabold">
                      <td className="py-2 px-3.5 text-[#111827] border-r border-[#111827]/20">
                        Tổng chi phí biến đổi (v)
                      </td>
                      <td className="py-2 px-3.5 font-mono-tech text-[13px] text-[#111827] border-r border-[#111827]/20 whitespace-nowrap">
                        447.000 đ / 1 sản phẩm
                      </td>
                      <td className="py-2 px-3.5 font-semibold text-[#111827]">
                        Chiếm 49,67% giá bán sỉ B2B thuần P = 900.000 đ/bộ (chưa VAT)
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Full Unit Cost Conversion (3 Cards) */}
              <div className="space-y-2">
                <div className="font-mono-tech text-[11px] font-extrabold text-[#E85D3F] uppercase tracking-wider">
                  QUY ĐỔI GIÁ THÀNH TOÀN PHẦN 1 SẢN PHẨM (GỒM ĐỊNH PHÍ &amp; PHÂN BỔ CAPEX 3 NĂM)
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#111827] p-4 text-center space-y-1">
                    <div className="font-mono-tech text-[10.5px] font-extrabold text-slate-600 uppercase">
                      SỐ DƯ ĐẢM PHÍ (LÃI GỘP)
                    </div>
                    <div className="font-display font-extrabold text-2xl sm:text-[26px] text-[#111827]">
                      453.000 đ/bộ
                    </div>
                    <div className="text-xs text-slate-600">CM = P (900k) − v (447k)</div>
                    <div className="font-mono-tech text-xs font-extrabold text-[#0F766E]">
                      Biên đảm phí đạt 50,33%
                    </div>
                  </div>

                  <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#F5B82E] p-4 text-center space-y-1">
                    <div className="font-mono-tech text-[10.5px] font-extrabold text-slate-600 uppercase">
                      GIÁ THÀNH HÒA VỐN KT (51/th)
                    </div>
                    <div className="font-display font-extrabold text-2xl sm:text-[26px] text-[#E85D3F]">
                      896.673 đ/bộ
                    </div>
                    <div className="text-xs text-slate-600">447k + 433,3k (ĐP) + 16,3k (KH)</div>
                    <div className="font-mono-tech text-xs font-bold text-slate-700">
                      Hòa vốn vận hành: 49 sp/tháng
                    </div>
                  </div>

                  <div className="bg-[#E8F3EC] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#0D9488] p-4 text-center space-y-1">
                    <div className="font-mono-tech text-[10.5px] font-extrabold text-[#0F766E] uppercase">
                      GIÁ THÀNH QUY MÔ (80/th)
                    </div>
                    <div className="font-display font-extrabold text-2xl sm:text-[26px] text-[#0F766E]">
                      733.667 đ/bộ
                    </div>
                    <div className="text-xs text-slate-700">447k + 276,3k (ĐP) + 10,4k (KH)</div>
                    <div className="font-mono-tech text-xs font-extrabold text-[#0F766E]">
                      Lãi trước thuế: +166.333 đ/bộ
                    </div>
                  </div>
                </div>
              </div>

              {/* Year 1 Seed Capital Breakdown */}
              <div className="bg-[#111827] text-white border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#F5B82E] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-display font-extrabold text-xs sm:text-sm text-[#F5B82E] uppercase tracking-wide">
                    NHU CẦU VỐN MỒI DỰ TRÙ NĂM 1 (ĐỒNG BỘ KHỐI 5): 169,54 TRIỆU ĐỒNG
                  </div>
                  <span className="font-mono-tech text-[11px] font-bold bg-slate-800 border border-slate-600 text-[#2DD4BF] px-2.5 py-0.5 rounded">
                    ~24,22 TR/THÀNH VIÊN × 7 NGƯỜI
                  </span>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {[
                    {
                      title: 'Đầu tư ban đầu (CAPEX)',
                      val: '30,00 tr',
                      sub: 'Bảng 2 (QC, MVP, SHTT)',
                      accent: '#2DD4BF',
                    },
                    {
                      title: 'Bù thâm hụt VH Năm 1',
                      val: '97,59 tr',
                      sub: 'Doanh thu 333 − CP 430,59',
                      accent: '#E85D3F',
                    },
                    {
                      title: 'Tồn kho linh kiện 50 bộ',
                      val: '19,85 tr',
                      sub: '50 bộ × 397.000 đ/bộ',
                      accent: '#F5B82E',
                    },
                    {
                      title: 'Dự phòng thanh khoản',
                      val: '22,10 tr',
                      sub: '01 tháng định phí cố định',
                      accent: '#38BDF8',
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      style={{ borderTopColor: item.accent }}
                      className="bg-slate-800/90 border border-slate-700 border-t-[3px] rounded-[6px] p-3 text-center space-y-0.5"
                    >
                      <div className="text-[11px] font-bold text-slate-200">{item.title}</div>
                      <div
                        className="font-display font-extrabold text-xl"
                        style={{ color: item.accent }}
                      >
                        {item.val}
                      </div>
                      <div className="text-[10.5px] text-slate-400">{item.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* SLIDE 5/6: Tổng hợp Năm 1, Điểm hòa vốn & Độ nhạy ±20%         */}
          {/* ============================================================== */}
          {slide === 4 && (
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-xl sm:text-[26px] text-[#111827] leading-tight">
                    Tổng hợp Năm 1,{' '}
                    <span className="amber-highlight">Điểm hòa vốn &amp; Độ nhạy ±20%</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Dòng tiền 12 tháng đầu (370 bộ) và kiểm thử biên an toàn khi chi phí/giá bán biến động
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#E8F3EC] text-[#0F766E] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <BarChart3 className="w-3.5 h-3.5" />
                  {current.tag}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                {/* Left: 12-Month Table */}
                <div className="lg:col-span-7 overflow-x-auto rounded-[7px] border-2 border-[#111827]">
                  <table className="w-full min-w-[460px] border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#111827] text-white font-display font-bold">
                        <th className="py-2 px-2 text-center border-r border-slate-700">Tháng</th>
                        <th className="py-2 px-2 text-center border-r border-slate-700">SL (bộ)</th>
                        <th className="py-2 px-2.5 text-right border-r border-slate-700">
                          Doanh thu (VND)
                        </th>
                        <th className="py-2 px-2.5 text-right border-r border-slate-700">
                          Chi phí VH (VND)
                        </th>
                        <th className="py-2 px-2.5 text-right">Chênh lệch (VND)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 font-mono-tech">
                      {YEAR1_MONTHS.map((r, idx) => (
                        <tr key={r.m} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF7F2]'}>
                          <td className="py-1.5 px-2 text-center font-extrabold text-[#111827] border-r border-slate-200">
                            {r.m}
                          </td>
                          <td className="py-1.5 px-2 text-center font-semibold text-slate-800 border-r border-slate-200">
                            {r.qty}
                          </td>
                          <td className="py-1.5 px-2.5 text-right text-slate-800 border-r border-slate-200">
                            {r.rev}
                          </td>
                          <td className="py-1.5 px-2.5 text-right text-slate-800 border-r border-slate-200">
                            {r.cost}
                          </td>
                          <td className="py-1.5 px-2.5 text-right font-semibold text-[#C2410C]">
                            {r.diff}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="bg-[#FEF3C7] border-t-2 border-[#111827] font-mono-tech font-extrabold text-[#111827]">
                        <td className="py-2 px-2 text-center font-display border-r border-[#111827]/20">
                          Tổng
                        </td>
                        <td className="py-2 px-2 text-center border-r border-[#111827]/20">370</td>
                        <td className="py-2 px-2.5 text-right text-[#0F766E] border-r border-[#111827]/20">
                          333.000.000
                        </td>
                        <td className="py-2 px-2.5 text-right border-r border-[#111827]/20">
                          430.590.000
                        </td>
                        <td className="py-2 px-2.5 text-right text-[#C2410C]">−97.590.000</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                {/* Right: Break-Even Box + SVG Chart + Sensitivity ±20% Table */}
                <div className="lg:col-span-5 space-y-2.5">
                  <div className="bg-[#E8F3EC] border-2 border-[#111827] rounded-[7px] shadow-[3px_3px_0px_#0D9488] px-3 py-2 text-center space-y-0.5">
                    <div className="font-mono-tech text-[10px] font-extrabold text-[#0F766E] uppercase">
                      ĐIỂM HÒA VỐN HÀNG THÁNG (F = 22,10 TR)
                    </div>
                    <div className="font-display font-extrabold text-lg sm:text-xl text-[#111827]">
                      Q₀ = 49 sp/tháng (44,10 tr)
                    </div>
                    <div className="font-mono-tech text-[10.5px] font-bold text-slate-700">
                      Kế toán (+CAPEX): 51 sp/th • 586 sp/năm
                    </div>
                  </div>

                  <BreakEvenChart />

                  <div className="space-y-1">
                    <div className="font-mono-tech text-[10px] font-extrabold text-[#E85D3F] uppercase tracking-wider">
                      PHÂN TÍCH ĐỘ NHẠY ±20% (SX &amp; GIÁ BÁN)
                    </div>
                    <div className="overflow-x-auto rounded-[6px] border-2 border-[#111827]">
                      <table className="w-full border-collapse text-[11.5px]">
                        <thead>
                          <tr className="bg-[#111827] text-white font-display font-bold">
                            <th className="py-1 px-2.5 text-left border-r border-slate-700">
                              Kịch bản
                            </th>
                            <th className="py-1 px-2 text-right border-r border-slate-700">CM</th>
                            <th className="py-1 px-2.5 text-right">Hòa vốn</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {SENSITIVITY_ROWS.map((s) => (
                            <tr
                              key={s.scenario}
                              className={
                                s.tone === 'base'
                                  ? 'bg-[#FEF3C7] font-extrabold'
                                  : s.tone === 'good'
                                    ? 'bg-[#E8F3EC]'
                                    : 'bg-white'
                              }
                            >
                              <td className="py-1 px-2.5 text-[#111827] border-r border-slate-200">
                                {s.scenario}
                              </td>
                              <td className="py-1 px-2 text-right font-mono-tech text-slate-800 border-r border-slate-200">
                                {s.cm}
                              </td>
                              <td
                                className={`py-1 px-2.5 text-right font-mono-tech font-extrabold ${
                                  s.tone === 'good'
                                    ? 'text-[#0F766E]'
                                    : s.tone === 'warn'
                                      ? 'text-[#C2410C]'
                                      : 'text-[#111827]'
                                }`}
                              >
                                {s.bep}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* SLIDE 6/6: Các yếu tố tạo giá trị (Lean Value-Driven)          */}
          {/* ============================================================== */}
          {slide === 5 && (
            <div className="p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-xl sm:text-[26px] text-[#111827] leading-tight">
                    Các yếu tố tạo giá trị{' '}
                    <span className="amber-highlight">(Lean Value-Driven)</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    6 trụ cột tối ưu cấu trúc chi phí gắn trực tiếp với giá trị cốt lõi cho xưởng đóng pin
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#FEF3C7] text-[#B45309] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <Sparkles className="w-3.5 h-3.5" />
                  {current.tag}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {VALUE_DRIVERS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className={`relative bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] p-5 ${item.shadow} space-y-3 overflow-hidden`}
                    >
                      <div
                        className="absolute top-0 left-0 right-0 h-1.5"
                        style={{ backgroundColor: item.accent }}
                      />
                      <div className="flex items-start justify-between gap-3 pt-1">
                        <h3 className="font-display font-extrabold text-base sm:text-lg text-[#111827] leading-snug">
                          {item.title}
                        </h3>
                        <span
                          className={`w-10 h-10 rounded-[6px] border-2 border-[#111827] flex items-center justify-center shrink-0 ${item.badgeBg}`}
                        >
                          <Icon className="w-5 h-5" />
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
