import React, { useState } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BatteryCharging,
  Clock,
  Cpu,
  Gauge,
  Microchip,
  Monitor,
  ShieldCheck,
  Sparkles,
  Thermometer,
  Zap,
} from 'lucide-react';

type LayerId = 1 | 2 | 3 | 4;

const LAYER_PILLS: { id: LayerId; label: string; dot: string; activeBg: string }[] = [
  { id: 1, label: '1. Công suất', dot: '#F5B82E', activeBg: 'bg-[#F5B82E] text-[#111827]' },
  { id: 2, label: '2. Đo lường', dot: '#38BDF8', activeBg: 'bg-[#0284C7] text-white' },
  { id: 3, label: '3. Xử lý', dot: '#2DD4BF', activeBg: 'bg-[#0D9488] text-white' },
  { id: 4, label: '4. Hiển thị / AI', dot: '#A78BFA', activeBg: 'bg-[#7C3AED] text-white' },
];

const POWER_NODES = [
  {
    title: 'Bộ sạc 2S',
    sub: 'Nạp năng lượng 8,4 V',
    icon: Zap,
    iconBg: 'bg-[#FEF3C7] text-[#B45309]',
  },
  {
    title: 'BMS 2S bảo vệ',
    sub: 'Bảo vệ phần cứng độc lập',
    icon: ShieldCheck,
    iconBg: 'bg-[#FEF3C7] text-[#B45309]',
  },
  {
    title: 'Pack pin 2S1P',
    sub: '2 cell Li-ion nối tiếp',
    icon: BatteryCharging,
    iconBg: 'bg-[#F5B82E] text-[#111827]',
    emphasis: true,
  },
  {
    title: 'Tải / nhánh xả',
    sub: 'Đóng ngắt & xả tải',
    icon: Activity,
    iconBg: 'bg-[#FEF3C7] text-[#B45309]',
  },
];

export const SystemArchitectureSlide: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<LayerId | null>(null);

  const toggleLayer = (id: LayerId) => {
    setActiveLayer((prev) => (prev === id ? null : id));
  };

  const layerOpacity = (id: LayerId) =>
    activeLayer === null || activeLayer === id ? 'opacity-100' : 'opacity-40';

  const connOpacity = (from: LayerId, to: LayerId) =>
    activeLayer === null || activeLayer === from || activeLayer === to
      ? 'opacity-100'
      : 'opacity-25';

  return (
    <div className="p-5 sm:p-6 space-y-4">
      {/* Slide Title Strip matching EngineeringOpsSection Slides 1-5 */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b-2 border-dashed border-slate-200">
        <div>
          <h2 className="font-display font-extrabold text-2xl sm:text-[28px] text-[#111827] leading-tight">
            Sơ đồ khối nguyên lý hệ thống{' '}
            <span className="amber-highlight">AI-BMS 2S1P</span>
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Kiến trúc 4 tầng trực quan:{' '}
            <span className="font-bold text-[#111827]">
              Công suất → Đo lường → Xử lý ESP32-S3 → Hiển thị &amp; AI
            </span>
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#E8F3EC] text-[#0F766E] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
          <Cpu className="w-3.5 h-3.5" />
          KEY ACTIVITIES · 2/5
        </span>
      </div>

      {/* Interactive 4-Tier Spotlight Bar */}
      <div className="bg-[#111827] border-2 border-[#111827] rounded-[7px] px-4 py-2 shadow-[4px_4px_0px_#0D9488] flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-300">
          KIẾN TRÚC 4 TẦNG · BẤM ĐỂ NHẤN MẠNH TỪNG TẦNG
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {LAYER_PILLS.map((pill) => {
            const isSelected = activeLayer === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => toggleLayer(pill.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  isSelected
                    ? `${pill.activeBg} border-white`
                    : 'bg-slate-800/90 text-slate-200 border-slate-600 hover:border-white'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: isSelected ? 'currentColor' : pill.dot }}
                />
                <span>{pill.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================================================================== */}
      {/* DESKTOP (xl+): 4-Column Horizontal Schematic with Precision SVG Bus */}
      {/* ================================================================== */}
      <div className="hidden xl:grid xl:grid-cols-[minmax(0,1.06fr)_102px_minmax(0,1.5fr)_34px_minmax(0,1.12fr)_34px_minmax(0,1.14fr)] items-start">
        {/* -------------------- TIER 01: TẦNG CÔNG SUẤT -------------------- */}
        <div
          onClick={() => toggleLayer(1)}
          className={`rounded-[8px] border-2 border-[#111827] bg-[#FFFBEB] shadow-[4px_4px_0px_#D97706] transition-opacity duration-200 cursor-pointer ${layerOpacity(
            1,
          )}`}
        >
          <div className="h-[56px] px-2.5 flex items-center gap-2 border-b-2 border-dashed border-[#D97706]/35">
            <span className="font-mono-tech text-xs font-extrabold w-6 h-6 rounded-[5px] bg-[#F5B82E] text-[#111827] border-2 border-[#111827] flex items-center justify-center shrink-0">
              01
            </span>
            <div className="min-w-0">
              <div className="font-display font-extrabold text-[12.5px] text-[#B45309] leading-tight tracking-tight">
                TẦNG CÔNG SUẤT
              </div>
              <div className="text-[9.5px] font-medium text-amber-900/80 leading-tight tracking-[-0.015em]">
                Nạp · Bảo vệ · Lưu trữ · Xả tải
              </div>
            </div>
          </div>

          <div className="h-[372px] p-2.5 flex flex-col justify-between">
            {POWER_NODES.map((node, idx) => {
              const Icon = node.icon;
              return (
                <React.Fragment key={node.title}>
                  <div
                    className={`h-[70px] rounded-[6px] border-2 px-2.5 flex items-center gap-2 ${
                      node.emphasis
                        ? 'bg-white border-[#D97706] shadow-[3px_3px_0px_#D97706]'
                        : 'bg-white border-[#111827] shadow-[2px_2px_0px_#111827]'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-[5px] border border-[#111827] flex items-center justify-center shrink-0 ${node.iconBg}`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-display font-extrabold text-[12px] text-[#111827] leading-tight">
                        {node.title}
                      </div>
                      <div className="text-[10.5px] text-slate-600 leading-snug mt-0.5">
                        {node.sub}
                      </div>
                    </div>
                  </div>
                  {idx < POWER_NODES.length - 1 && (
                    <div className="flex items-center justify-center h-[24px]" aria-hidden="true">
                      <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
                        <line
                          x1="8"
                          y1="0"
                          x2="8"
                          y2="17"
                          stroke="#D97706"
                          strokeWidth="2.2"
                        />
                        <polygon points="3.5,15.5 12.5,15.5 8,23" fill="#D97706" />
                      </svg>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* ---------- CONNECTOR A: Dashed Measurement Signals (V, T, I) ---------- */}
        <div
          className={`pt-[58px] relative transition-opacity duration-200 ${connOpacity(1, 2)}`}
          aria-hidden="true"
        >
          <div className="relative h-[372px] w-full">
            <svg
              className="absolute top-0 -left-[12px] w-[126px] h-[372px] z-20 pointer-events-none"
              viewBox="0 0 126 372"
              fill="none"
            >
              {/* Signal 1: Pack pin (upper tap y=220) -> Voltage (y=63) */}
              <path
                d="M 0 220 L 18 220 L 18 63 L 119 63"
                stroke="#0284C7"
                strokeWidth="2"
                strokeDasharray="5 3.5"
                strokeLinejoin="round"
              />
              <polygon points="116,58.5 126,63 116,67.5" fill="#0284C7" />

              {/* Signal 2: Pack pin (lower tap y=246) -> Temp (y=188) */}
              <path
                d="M 0 246 L 25 246 L 25 188 L 119 188"
                stroke="#0284C7"
                strokeWidth="2"
                strokeDasharray="5 3.5"
                strokeLinejoin="round"
              />
              <polygon points="116,183.5 126,188 116,192.5" fill="#0284C7" />

              {/* Signal 3: Load/Discharge (y=327) -> Current INA (y=327) */}
              <path
                d="M 0 327 L 119 327"
                stroke="#0284C7"
                strokeWidth="2"
                strokeDasharray="5 3.5"
              />
              <polygon points="116,322.5 126,327 116,331.5" fill="#0284C7" />
            </svg>

            {/* Signal Label Pills centered cleanly inside the 102px gap */}
            <div
              style={{ top: '63px' }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 bg-white border-[1.5px] border-[#0284C7] rounded-[5px] px-1.5 py-1 text-center shadow-[2px_2px_0px_#0284C7] whitespace-nowrap"
            >
              <div className="font-display font-extrabold text-[10px] text-[#0369A1] leading-none">
                Điện áp
              </div>
              <div className="font-mono-tech font-bold text-[9.5px] text-[#111827] leading-tight mt-0.5">
                V1, V2, Vpack
              </div>
            </div>

            <div
              style={{ top: '188px' }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 bg-white border-[1.5px] border-[#0284C7] rounded-[5px] px-2 py-1 text-center shadow-[2px_2px_0px_#0284C7] whitespace-nowrap"
            >
              <div className="font-display font-extrabold text-[10px] text-[#0369A1] leading-none">
                Nhiệt độ
              </div>
              <div className="font-mono-tech font-bold text-[9.5px] text-[#111827] leading-tight mt-0.5">
                T1, T2
              </div>
            </div>

            <div
              style={{ top: '327px' }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 bg-white border-[1.5px] border-[#0284C7] rounded-[5px] px-2 py-1 text-center shadow-[2px_2px_0px_#0284C7] whitespace-nowrap"
            >
              <div className="font-display font-extrabold text-[10px] text-[#0369A1] leading-none">
                Dòng sạc/xả
              </div>
            </div>
          </div>
        </div>

        {/* -------------------- TIER 02: TẦNG ĐO LƯỜNG -------------------- */}
        <div
          onClick={() => toggleLayer(2)}
          className={`rounded-[8px] border-2 border-[#111827] bg-[#F0F9FF] shadow-[4px_4px_0px_#0284C7] transition-opacity duration-200 cursor-pointer ${layerOpacity(
            2,
          )}`}
        >
          <div className="h-[56px] px-2.5 flex items-center gap-2 border-b-2 border-dashed border-[#0284C7]/35">
            <span className="font-mono-tech text-xs font-extrabold w-6 h-6 rounded-[5px] bg-[#0284C7] text-white border-2 border-[#111827] flex items-center justify-center shrink-0">
              02
            </span>
            <div className="min-w-0">
              <div className="font-display font-extrabold text-[12.5px] text-[#0369A1] leading-tight tracking-tight">
                TẦNG ĐO LƯỜNG
              </div>
              <div className="text-[9.5px] font-medium text-sky-900/80 leading-tight">
                Cảm biến V - T - I &amp; Chuyển đổi ADC
              </div>
            </div>
          </div>

          <div className="h-[372px] p-2.5 relative">
            {/* Row 1: Voltage Divider -> ADC / ADS1115 (center y = 63) */}
            <div className="absolute left-2.5 right-2.5 top-[16px] h-[94px] flex items-center gap-1.5">
              <div className="flex-1 h-full rounded-[6px] border-2 border-[#111827] bg-white shadow-[2px_2px_0px_#0284C7] px-2.5 py-2 flex items-center gap-2 min-w-0">
                <span className="w-7 h-7 rounded-[5px] bg-[#E0F2FE] text-[#0369A1] border border-[#111827] flex items-center justify-center shrink-0 font-mono-tech font-extrabold text-xs">
                  V
                </span>
                <div className="min-w-0">
                  <div className="font-display font-extrabold text-[11.5px] text-[#111827] leading-tight">
                    Khối đo điện áp
                  </div>
                  <div className="text-[10.5px] text-slate-600 leading-snug mt-0.5">
                    Cầu chia áp từng cell
                  </div>
                </div>
              </div>

              <ArrowRight className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />

              <div className="w-[104px] h-full rounded-[6px] border-2 border-[#0284C7] bg-white shadow-[3px_3px_0px_#0284C7] px-2 py-2 flex flex-col items-center justify-center text-center shrink-0">
                <span className="w-7 h-7 rounded-[5px] bg-[#0284C7] text-white border border-[#111827] flex items-center justify-center mb-1">
                  <Microchip className="w-3.5 h-3.5" />
                </span>
                <div className="font-display font-extrabold text-[11px] text-[#111827] leading-tight">
                  ADC / ADS1115
                </div>
                <div className="text-[10px] text-slate-600 leading-tight mt-0.5">
                  Số hóa điện áp
                </div>
              </div>
            </div>

            {/* Row 2: Temperature (center y = 188) */}
            <div className="absolute left-2.5 right-2.5 top-[147px] h-[82px] rounded-[6px] border-2 border-[#111827] bg-white shadow-[2px_2px_0px_#0284C7] px-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-[5px] bg-[#E0F2FE] text-[#0369A1] border border-[#111827] flex items-center justify-center shrink-0">
                <Thermometer className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="font-display font-extrabold text-[12px] text-[#111827] leading-tight">
                  Khối đo nhiệt độ
                </div>
                <div className="text-[11px] text-slate-600 leading-snug mt-0.5">
                  LM35 → ADC nội ESP32
                </div>
              </div>
            </div>

            {/* Row 3: INA Current (center y = 327) */}
            <div className="absolute left-2.5 right-2.5 top-[289px] h-[76px] rounded-[6px] border-2 border-[#111827] bg-white shadow-[2px_2px_0px_#0284C7] px-3 flex items-center gap-3">
              <span className="w-8 h-8 rounded-[5px] bg-[#E0F2FE] text-[#0369A1] border border-[#111827] flex items-center justify-center shrink-0">
                <Gauge className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="font-display font-extrabold text-[12px] text-[#111827] leading-tight">
                  Khối đo dòng INA
                </div>
                <div className="text-[11px] text-slate-600 leading-snug mt-0.5">
                  INA219 / INA226 (I²C)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- CONNECTOR B: 3-to-1 Sensor Bus into ESP32-S3 ---------- */}
        <div
          className={`pt-[58px] relative transition-opacity duration-200 ${connOpacity(2, 3)}`}
          aria-hidden="true"
        >
          <div className="relative h-[372px] w-full">
            <svg
              className="absolute top-0 -left-[12px] w-[58px] h-[372px] z-20 pointer-events-none"
              viewBox="0 0 58 372"
              fill="none"
            >
              {/* From ADC/ADS1115 (y=63) -> ESP32-S3 upper port (y=158) */}
              <path
                d="M 0 63 L 29 63 L 29 158 L 51 158"
                stroke="#0284C7"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <polygon points="48,153.5 58,158 48,162.5" fill="#0284C7" />

              {/* From Temperature (y=188) -> ESP32-S3 middle port (y=188) */}
              <path d="M 0 188 L 51 188" stroke="#0284C7" strokeWidth="2.1" />
              <polygon points="48,183.5 58,188 48,192.5" fill="#0284C7" />

              {/* From INA Current (y=327) -> ESP32-S3 lower port (y=218) */}
              <path
                d="M 0 327 L 29 327 L 29 218 L 51 218"
                stroke="#0284C7"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <polygon points="48,213.5 58,218 48,222.5" fill="#0284C7" />
            </svg>
          </div>
        </div>

        {/* -------------------- TIER 03: TẦNG XỬ LÝ -------------------- */}
        <div
          onClick={() => toggleLayer(3)}
          className={`rounded-[8px] border-2 border-[#111827] bg-[#E8F3EC] shadow-[4px_4px_0px_#0D9488] transition-opacity duration-200 cursor-pointer ${layerOpacity(
            3,
          )}`}
        >
          <div className="h-[56px] px-2.5 flex items-center gap-2 border-b-2 border-dashed border-[#0D9488]/35">
            <span className="font-mono-tech text-xs font-extrabold w-6 h-6 rounded-[5px] bg-[#0D9488] text-white border-2 border-[#111827] flex items-center justify-center shrink-0">
              03
            </span>
            <div className="min-w-0">
              <div className="font-display font-extrabold text-[12.5px] text-[#0F766E] leading-tight tracking-tight">
                TẦNG XỬ LÝ
              </div>
              <div className="text-[9.5px] font-medium text-teal-900/80 leading-tight">
                Thu thập · Tính toán · Phân tích
              </div>
            </div>
          </div>

          <div className="h-[372px] p-2.5 relative">
            {/* Vertically centered MCU -> Processing pair (center y = 188) */}
            <div className="absolute left-2.5 right-2.5 top-[108px] h-[160px] flex items-center gap-1.5">
              {/* ESP32-S3 Prominent Dark Teal Card */}
              <div className="flex-1 h-full rounded-[7px] border-2 border-[#111827] bg-[#0F766E] text-white shadow-[3px_3px_0px_#111827] px-2 py-2.5 flex flex-col items-center justify-center text-center">
                <span className="w-8 h-8 rounded-[6px] bg-white/15 border border-white/40 flex items-center justify-center mb-2">
                  <Cpu className="w-4 h-4 text-[#F5B82E]" />
                </span>
                <div className="font-display font-extrabold text-[12.5px] leading-tight">
                  ESP32-S3
                </div>
                <div className="text-[10px] text-teal-100 leading-snug mt-1">
                  Vi điều khiển trung tâm
                </div>
              </div>

              <ArrowRight className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />

              {/* Xử lý dữ liệu Card */}
              <div className="flex-1 h-full rounded-[7px] border-2 border-[#111827] bg-white shadow-[3px_3px_0px_#0D9488] px-2 py-2.5 flex flex-col items-center justify-center text-center">
                <span className="w-8 h-8 rounded-[6px] bg-[#CCFBF1] text-[#0F766E] border border-[#111827] flex items-center justify-center mb-2">
                  <Activity className="w-4 h-4" />
                </span>
                <div className="font-display font-extrabold text-[12px] text-[#111827] leading-tight">
                  Xử lý dữ liệu
                </div>
                <div className="text-[10px] text-slate-600 leading-snug mt-1">
                  Quy đổi, lọc &amp; kiểm tra lỗi
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- CONNECTOR C: 1-to-3 Output Bus to Display & AI ---------- */}
        <div
          className={`pt-[58px] relative transition-opacity duration-200 ${connOpacity(3, 4)}`}
          aria-hidden="true"
        >
          <div className="relative h-[372px] w-full">
            <svg
              className="absolute top-0 -left-[12px] w-[58px] h-[372px] z-20 pointer-events-none"
              viewBox="0 0 58 372"
              fill="none"
            >
              {/* Upper branch (y=158) -> Battery State (y=63) */}
              <path
                d="M 0 158 L 29 158 L 29 63 L 51 63"
                stroke="#7C3AED"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <polygon points="48,58.5 58,63 48,67.5" fill="#7C3AED" />

              {/* Middle branch (y=188) -> OLED / Serial / Web (y=188) */}
              <path d="M 0 188 L 51 188" stroke="#7C3AED" strokeWidth="2.1" />
              <polygon points="48,183.5 58,188 48,192.5" fill="#7C3AED" />

              {/* Lower branch (y=218) -> SoC / SoH / Cảnh báo (y=317) */}
              <path
                d="M 0 218 L 29 218 L 29 317 L 51 317"
                stroke="#7C3AED"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <polygon points="48,312.5 58,317 48,321.5" fill="#7C3AED" />
            </svg>
          </div>
        </div>

        {/* -------------------- TIER 04: HIỂN THỊ & AI -------------------- */}
        <div
          onClick={() => toggleLayer(4)}
          className={`rounded-[8px] border-2 border-[#111827] bg-[#F5F3FF] shadow-[4px_4px_0px_#7C3AED] transition-opacity duration-200 cursor-pointer ${layerOpacity(
            4,
          )}`}
        >
          <div className="h-[56px] px-2.5 flex items-center gap-2 border-b-2 border-dashed border-[#7C3AED]/35">
            <span className="font-mono-tech text-xs font-extrabold w-6 h-6 rounded-[5px] bg-[#7C3AED] text-white border-2 border-[#111827] flex items-center justify-center shrink-0">
              04
            </span>
            <div className="min-w-0">
              <div className="font-display font-extrabold text-[12.5px] text-[#6D28D9] leading-tight tracking-tight">
                HIỂN THỊ &amp; AI
              </div>
              <div className="text-[9.5px] font-medium text-violet-900/80 leading-tight tracking-[-0.015em]">
                Trạng thái · Giao diện · Ước lượng
              </div>
            </div>
          </div>

          <div className="h-[372px] p-2.5 relative">
            {/* Row 1: State Classification (center y = 63) */}
            <div className="absolute left-2.5 right-2.5 top-[18px] h-[90px] rounded-[6px] border-2 border-[#111827] bg-white shadow-[2px_2px_0px_#7C3AED] px-2.5 flex items-center gap-2">
              <span className="w-8 h-8 rounded-[5px] bg-[#EDE9FE] text-[#6D28D9] border border-[#111827] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="font-display font-extrabold text-[11.5px] text-[#111827] leading-tight">
                  Xác định trạng thái pin
                </div>
                <div className="text-[10px] text-slate-600 leading-snug mt-0.5">
                  Sạc (CHG) · Xả (DIS) · Nghỉ (IDLE)
                </div>
              </div>
            </div>

            {/* Row 2: OLED / Serial / Web (center y = 188) */}
            <div className="absolute left-2.5 right-2.5 top-[143px] h-[90px] rounded-[6px] border-2 border-[#111827] bg-white shadow-[2px_2px_0px_#7C3AED] px-2.5 flex items-center gap-2">
              <span className="w-8 h-8 rounded-[5px] bg-[#EDE9FE] text-[#6D28D9] border border-[#111827] flex items-center justify-center shrink-0">
                <Monitor className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="font-display font-extrabold text-[11.5px] text-[#111827] leading-tight">
                  OLED / Serial / Web
                </div>
                <div className="text-[10px] text-slate-600 leading-snug mt-0.5">
                  Hiển thị &amp; theo dõi trực tiếp
                </div>
              </div>
            </div>

            {/* Row 3: SoC / SoH / Cảnh báo (center y = 317 — AI Dashed Accent) */}
            <div className="absolute left-2.5 right-2.5 top-[272px] h-[90px] rounded-[6px] border-2 border-dashed border-[#7C3AED] bg-white shadow-[3px_3px_0px_#7C3AED] px-2.5 flex items-center gap-2">
              <span className="w-8 h-8 rounded-[5px] bg-[#7C3AED] text-white border border-[#111827] flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="font-display font-extrabold text-[11.5px] text-[#6D28D9] leading-tight">
                  SoC / SoH / Cảnh báo
                </div>
                <div className="text-[10px] text-slate-600 leading-snug mt-0.5">
                  Ước lượng AI &amp; cảnh báo sớm
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================== */}
      {/* MOBILE & TABLET (< xl): Clean Stacked 4-Tier Architecture Flow     */}
      {/* ================================================================== */}
      <div className="xl:hidden space-y-3">
        {/* Tier 01 */}
        <div
          className={`rounded-[8px] border-2 border-[#111827] bg-[#FFFBEB] shadow-[4px_4px_0px_#D97706] p-4 space-y-3 ${layerOpacity(
            1,
          )}`}
        >
          <div className="flex items-center gap-2.5">
            <span className="font-mono-tech text-xs font-extrabold w-7 h-7 rounded-[5px] bg-[#F5B82E] text-[#111827] border-2 border-[#111827] flex items-center justify-center shrink-0">
              01
            </span>
            <div>
              <div className="font-display font-extrabold text-sm text-[#B45309]">
                TẦNG CÔNG SUẤT
              </div>
              <div className="text-xs text-amber-900/75">Nạp · Bảo vệ · Lưu trữ · Xả tải</div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {POWER_NODES.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.title}
                  className="bg-white border-2 border-[#111827] rounded-[6px] p-3 flex items-center gap-2.5"
                >
                  <span
                    className={`w-8 h-8 rounded-[5px] border border-[#111827] flex items-center justify-center shrink-0 ${node.iconBg}`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="font-display font-extrabold text-xs text-[#111827]">
                      {node.title}
                    </div>
                    <div className="text-[11px] text-slate-600">{node.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Signal bridge 01 -> 02 */}
        <div className="flex flex-wrap items-center justify-center gap-2 py-1">
          <ArrowDown className="w-4 h-4 text-[#0284C7]" />
          {['Điện áp V1, V2, Vpack', 'Nhiệt độ T1, T2', 'Dòng sạc/xả'].map((sig) => (
            <span
              key={sig}
              className="font-mono-tech text-[11px] font-bold bg-[#F0F9FF] text-[#0369A1] border border-dashed border-[#0284C7] px-2 py-0.5 rounded"
            >
              {sig}
            </span>
          ))}
        </div>

        {/* Tier 02 */}
        <div
          className={`rounded-[8px] border-2 border-[#111827] bg-[#F0F9FF] shadow-[4px_4px_0px_#0284C7] p-4 space-y-3 ${layerOpacity(
            2,
          )}`}
        >
          <div className="flex items-center gap-2.5">
            <span className="font-mono-tech text-xs font-extrabold w-7 h-7 rounded-[5px] bg-[#0284C7] text-white border-2 border-[#111827] flex items-center justify-center shrink-0">
              02
            </span>
            <div>
              <div className="font-display font-extrabold text-sm text-[#0369A1]">
                TẦNG ĐO LƯỜNG
              </div>
              <div className="text-xs text-sky-900/75">Cảm biến V - T - I &amp; Chuyển đổi ADC</div>
            </div>
          </div>
          <div className="space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-2">
              <div className="bg-white border-2 border-[#111827] rounded-[6px] p-3 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-[5px] bg-[#E0F2FE] text-[#0369A1] border border-[#111827] flex items-center justify-center font-mono-tech font-extrabold text-xs shrink-0">
                  V
                </span>
                <div>
                  <div className="font-display font-extrabold text-xs text-[#111827]">
                    Khối đo điện áp
                  </div>
                  <div className="text-[11px] text-slate-600">Cầu chia áp từng cell</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#0284C7] mx-auto rotate-90 sm:rotate-0" />
              <div className="bg-white border-2 border-[#0284C7] rounded-[6px] p-3 flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-[5px] bg-[#0284C7] text-white border border-[#111827] flex items-center justify-center shrink-0">
                  <Microchip className="w-3.5 h-3.5" />
                </span>
                <div>
                  <div className="font-display font-extrabold text-xs text-[#111827]">
                    ADC / ADS1115
                  </div>
                  <div className="text-[11px] text-slate-600">Số hóa điện áp</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="bg-white border-2 border-[#111827] rounded-[6px] p-3 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-[5px] bg-[#E0F2FE] text-[#0369A1] border border-[#111827] flex items-center justify-center shrink-0">
                  <Thermometer className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-display font-extrabold text-xs text-[#111827]">
                    Khối đo nhiệt độ
                  </div>
                  <div className="text-[11px] text-slate-600">LM35 → ADC nội ESP32</div>
                </div>
              </div>
              <div className="bg-white border-2 border-[#111827] rounded-[6px] p-3 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-[5px] bg-[#E0F2FE] text-[#0369A1] border border-[#111827] flex items-center justify-center shrink-0">
                  <Gauge className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-display font-extrabold text-xs text-[#111827]">
                    Khối đo dòng INA
                  </div>
                  <div className="text-[11px] text-slate-600">INA219 / INA226 (I²C)</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center py-0.5">
          <ArrowDown className="w-5 h-5 text-[#0D9488]" />
        </div>

        {/* Tier 03 */}
        <div
          className={`rounded-[8px] border-2 border-[#111827] bg-[#E8F3EC] shadow-[4px_4px_0px_#0D9488] p-4 space-y-3 ${layerOpacity(
            3,
          )}`}
        >
          <div className="flex items-center gap-2.5">
            <span className="font-mono-tech text-xs font-extrabold w-7 h-7 rounded-[5px] bg-[#0D9488] text-white border-2 border-[#111827] flex items-center justify-center shrink-0">
              03
            </span>
            <div>
              <div className="font-display font-extrabold text-sm text-[#0F766E]">TẦNG XỬ LÝ</div>
              <div className="text-xs text-teal-900/75">Thu thập · Tính toán · Phân tích</div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-2.5">
            <div className="rounded-[6px] border-2 border-[#111827] bg-[#0F766E] text-white p-3.5 flex items-center gap-3">
              <span className="w-9 h-9 rounded-[5px] bg-white/15 border border-white/40 flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5 text-[#F5B82E]" />
              </span>
              <div>
                <div className="font-display font-extrabold text-sm">ESP32-S3</div>
                <div className="text-xs text-teal-100">Vi điều khiển trung tâm</div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#0D9488] mx-auto rotate-90 sm:rotate-0" />
            <div className="rounded-[6px] border-2 border-[#111827] bg-white p-3.5 flex items-center gap-3">
              <span className="w-9 h-9 rounded-[5px] bg-[#CCFBF1] text-[#0F766E] border border-[#111827] flex items-center justify-center shrink-0">
                <Activity className="w-5 h-5" />
              </span>
              <div>
                <div className="font-display font-extrabold text-sm text-[#111827]">
                  Xử lý dữ liệu
                </div>
                <div className="text-xs text-slate-600">Quy đổi, lọc &amp; kiểm tra lỗi</div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center py-0.5">
          <ArrowDown className="w-5 h-5 text-[#7C3AED]" />
        </div>

        {/* Tier 04 */}
        <div
          className={`rounded-[8px] border-2 border-[#111827] bg-[#F5F3FF] shadow-[4px_4px_0px_#7C3AED] p-4 space-y-3 ${layerOpacity(
            4,
          )}`}
        >
          <div className="flex items-center gap-2.5">
            <span className="font-mono-tech text-xs font-extrabold w-7 h-7 rounded-[5px] bg-[#7C3AED] text-white border-2 border-[#111827] flex items-center justify-center shrink-0">
              04
            </span>
            <div>
              <div className="font-display font-extrabold text-sm text-[#6D28D9]">
                HIỂN THỊ &amp; AI
              </div>
              <div className="text-xs text-violet-900/75">Trạng thái · Giao diện · Ước lượng</div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="bg-white border-2 border-[#111827] rounded-[6px] p-3 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-[5px] bg-[#EDE9FE] text-[#6D28D9] border border-[#111827] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </span>
              <div>
                <div className="font-display font-extrabold text-xs text-[#111827]">
                  Xác định trạng thái pin
                </div>
                <div className="text-[11px] text-slate-600">
                  Sạc (CHG) · Xả (DIS) · Nghỉ (IDLE)
                </div>
              </div>
            </div>
            <div className="bg-white border-2 border-[#111827] rounded-[6px] p-3 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-[5px] bg-[#EDE9FE] text-[#6D28D9] border border-[#111827] flex items-center justify-center shrink-0">
                <Monitor className="w-4 h-4" />
              </span>
              <div>
                <div className="font-display font-extrabold text-xs text-[#111827]">
                  OLED / Serial / Web
                </div>
                <div className="text-[11px] text-slate-600">Hiển thị &amp; theo dõi trực tiếp</div>
              </div>
            </div>
            <div className="bg-white border-2 border-dashed border-[#7C3AED] rounded-[6px] p-3 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-[5px] bg-[#7C3AED] text-white border border-[#111827] flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </span>
              <div>
                <div className="font-display font-extrabold text-xs text-[#6D28D9]">
                  SoC / SoH / Cảnh báo
                </div>
                <div className="text-[11px] text-slate-600">Ước lượng AI &amp; cảnh báo sớm</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legend + Safety Architecture Takeaway Strip (Zero "Nguồn:" footer) */}
      <div className="pt-3 border-t-2 border-dashed border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-700">
          <span className="inline-flex items-center gap-2">
            <span className="w-6 h-[3px] bg-[#D97706] rounded-full" />
            <span>Đường công suất</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-6 h-0 border-t-2 border-dashed border-[#0284C7]" />
            <span>Tín hiệu đo lường (V, T, I)</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-6 h-[3px] bg-[#0D9488] rounded-full" />
            <span>Luồng xử lý trung tâm</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-6 h-[3px] bg-[#7C3AED] rounded-full" />
            <span>Đầu ra hiển thị &amp; AI</span>
          </span>
        </div>

        <div className="bg-[#FEF3C7] border-2 border-[#111827] rounded-[6px] shadow-[3px_3px_0px_#111827] px-3.5 py-1.5 font-display font-extrabold text-xs text-[#111827]">
          BMS 2S bảo vệ phần cứng độc lập · ESP32-S3 giám sát &amp; AI
        </div>
      </div>
    </div>
  );
};
