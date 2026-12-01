import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronDown, Cpu, Layers, Scale, ShieldCheck } from 'lucide-react';
import { EvidenceBadge, Eyebrow } from '../ui/Primitives';

const VP_PILLARS = [
  {
    code: 'VP1',
    title: 'Cài đặt 1 chạm Tiếng Việt (≤ 5 phút)',
    badge: 'EST',
    summary:
      'Dây lực hàn sẵn, giắc cân bằng chống ngược cực và preset sẵn 13S–14S NMC / 15S–16S LFP giúp thợ cấu hình nhanh mà không phải dịch app EN/CN.',
    metric: 'Đo thời gian cấu hình App ≤ 5 phút/pack (tách riêng với công hàn cell).',
  },
  {
    code: 'VP2',
    title: 'Báo SOC/SOH minh bạch trạng thái',
    badge: 'LB/TECH',
    summary:
      'Kết hợp mô hình vật lý (ECM/EKF) + Random Forest SOH từ PBL5 (Macro-MAE 0,8973 pp trên LFP 30°C), gắn nhãn VALID / OOD / STALE thay vì đoán bừa.',
    metric: 'Kiểm chứng sai số riêng trên từng miền LFP/NMC và nhiệt độ tại bài thử B09.',
  },
  {
    code: 'VP3',
    title: 'Nhật ký đen (Event Log) phân định bảo hành',
    badge: 'H',
    summary:
      'Lưu mốc thời gian sự kiện quá dòng, quá nhiệt, sụt áp làm căn cứ kỹ thuật minh bạch giữa xưởng và chủ xe (không tự quy kết pháp lý).',
    metric: 'Tránh 2–3 ca bảo hành oan (1,5–3 tr/ca) trên lô 10 bộ là bù đủ chênh lệch giá.',
  },
  {
    code: 'VP4',
    title: 'Hỗ trợ kỹ thuật & đổi sửa tại Đà Nẵng',
    badge: 'EST',
    summary:
      'Phản hồi Zalo <2 giờ (giờ LV), đổi mới 1-đổi-1 trong 7 ngày (SLA 24–48h), sửa miễn phí từ ngày 8 đến hết tháng 3 nhờ lớp phủ Conformal Coating + gioăng tháo sửa và Event Log không phí thuê bao (0 đ SaaS, lưu Cloud 24T).',
    metric: 'So sánh trực tiếp thời gian quay vòng thực tế với mạch nhập tiểu ngạch.',
  },
];

const HOTSPOTS = [
  {
    id: 1,
    x: 31,
    y: 19,
    name: 'ESP32-S3-N16R8',
    role: 'MCU ứng dụng + BLE (khóa ≤+9 dBm miễn hợp quy)',
  },
  {
    id: 2,
    x: 27,
    y: 47,
    name: 'Cảm biến dòng áp (PBL5)',
    role: 'Bản thương mại nâng lên AFE TI BQ76952 13S–16S',
  },
  {
    id: 3,
    x: 31,
    y: 67,
    name: 'Mạch đệm & Cách ly mức',
    role: 'Tách biệt khối đo cảm biến và khối hiển thị',
  },
  {
    id: 4,
    x: 25,
    y: 86,
    name: 'LCD hiển thị thực tế',
    role: 'Đang đo thật: V:3.81V · I:−173mA · T:29.0°C',
  },
  {
    id: 5,
    x: 57,
    y: 89,
    name: 'Tải xả kiểm thử 5W22Ω',
    role: 'Mô phỏng dòng xả kiểm chứng thuật toán tại Lab',
  },
  {
    id: 6,
    x: 83,
    y: 46,
    name: 'Cell 18650 + Cảm biến nhiệt',
    role: 'Bản thương mại dùng 3× NTC phân bố trên pack',
  },
];

const BENCHMARKS = [
  {
    name: 'DALY Hardware 13S 40A',
    price: 327,
    priceLabel: '327k (lẻ)',
    tag: 'Bảo vệ cơ bản · Không BT/App',
    status: 'Thương mại',
    highlight: false,
  },
  {
    name: 'JBD SP14S004 (7–14S BT)',
    price: 420,
    priceLabel: '~420k (lẻ)',
    tag: 'Có BT/SOC (chỉ tới 14S; DB24SA08 có log)',
    status: 'Thương mại',
    highlight: false,
  },
  {
    name: 'DALY Balance / JK 40A',
    price: 780,
    priceLabel: '697k–850k',
    tag: 'Cân bằng chủ động · App EN/CN',
    status: 'Thương mại',
    highlight: false,
  },
  {
    name: 'SmartBMS Core 48V–40A',
    price: 850,
    priceLabel: '850k (sỉ B2B)',
    tag: '13S–16S · App VN + Event Log + Hỗ trợ ĐN',
    status: 'Nguyên mẫu (chờ 48V)',
    highlight: true,
  },
  {
    name: 'DALY Smart 13S 40A',
    price: 972,
    priceLabel: '972k (lẻ)',
    tag: 'Smart BMS phổ biến · BH hãng 12T',
    status: 'Thương mại',
    highlight: false,
  },
];

export const HardwareVPSection: React.FC = () => {
  const [openVp, setOpenVp] = useState(0);
  const [viewTab, setViewTab] = useState<'proto' | 'arch' | 'bench'>('proto');
  const [activePin, setActivePin] = useState(HOTSPOTS[0]);

  return (
    <section id="vp" className="pitch-scene bg-[#FAF7F2] py-16 sm:py-20 border-t border-dashed border-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <Eyebrow text="KHỐI 2 · VP · LÊ THANH LÂM · GIẢI PHÁP GIÁ TRỊ & PHẦN CỨNG" accent="teal" />
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#111827] leading-tight">
              SmartBMS Core 48V–40A: Phần cứng độc lập, App tiếng Việt, Hỗ trợ tại chỗ
            </h2>
          </div>
          <div className="font-mono-tech text-xs font-bold bg-[#FEF3C7] text-[#92400E] border-2 border-[#111827] px-3 py-1.5 rounded-[4px]">
            85×60×14 mm · ~135g · 13S–16S · 40A/80A/20A
          </div>
        </div>

        {/* NowaPlanet-style 50/50 Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT: VP1–VP4 Accordion + Spec Discipline */}
          <div className="lg:col-span-5 space-y-3">
            {VP_PILLARS.map((vp, idx) => {
              const isOpen = openVp === idx;
              return (
                <div
                  key={vp.code}
                  className={`rounded-[6px] border-2 border-[#111827] transition-all overflow-hidden ${
                    isOpen ? 'bg-white shadow-[4px_4px_0px_#0D9488]' : 'bg-white/75'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenVp(idx)}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono-tech text-xs font-extrabold px-2 py-0.5 rounded bg-[#111827] text-[#F5B82E] shrink-0">
                        {vp.code}
                      </span>
                      <span className="font-display font-bold text-sm sm:text-base text-[#111827] leading-snug">
                        {vp.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-slate-600 transition-transform ${
                        isOpen ? 'rotate-180 text-[#E85D3F]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 border-t border-dashed border-slate-200 space-y-2.5">
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {vp.summary}
                      </p>
                      <div className="flex items-start justify-between gap-2 bg-[#E8F3EC] rounded p-2.5 text-xs text-[#0F766E]">
                        <span className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>
                            <strong>Chỉ số đo:</strong> {vp.metric}
                          </span>
                        </span>
                        <EvidenceBadge code={vp.badge} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Anti-Hype & Independent Protection Banner */}
            <div className="bg-[#111827] text-white rounded-[6px] border-2 border-[#111827] p-4 space-y-2">
              <div className="flex items-center gap-2 font-mono-tech text-[11px] font-bold text-[#2DD4BF]">
                <ShieldCheck className="w-4 h-4" />
                <span>NGUYÊN TẮC KỸ THUẬT &amp; KỶ LUẬT PHÁT NGÔN V2</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Ngắt quá áp/ngắn mạch do <strong>TI BQ76952 + 8 MOSFET</strong> xử lý{' '}
                <strong>độc lập 100% với AI/BLE</strong>. Vỏ nhôm định hình <code>A6063-T5</code> +
                gioăng tháo lắp <em>hướng tới IP65 (chưa kiểm định)</em>. Bản 48V–40A hiện đang là{' '}
                <strong className="text-[#F5B82E]">hardware_validated = false</strong>.
              </p>
            </div>
          </div>

          {/* RIGHT: 3-Tab Visual Showcase */}
          <div className="lg:col-span-7 tactile-card overflow-hidden bg-white">
            {/* Tab Bar */}
            <div className="bg-[#111827] p-2 flex flex-wrap gap-1.5">
              {[
                { id: 'proto', icon: Cpu, label: 'Nguyên mẫu PBL5 (1S1P)' },
                { id: 'arch', icon: Layers, label: 'Kiến trúc F1–F5' },
                { id: 'bench', icon: Scale, label: 'So sánh Đối thủ [E2]' },
              ].map((t) => {
                const Icon = t.icon;
                const active = viewTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setViewTab(t.id as 'proto' | 'arch' | 'bench')}
                    className={`flex-1 min-w-[140px] px-3 py-2 rounded-[4px] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#F5B82E] text-[#111827]'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab 1: PBL5 Interactive Hotspot Photo */}
            {viewTab === 'proto' && (
              <div className="p-4 space-y-3">
                <div className="relative rounded-[5px] overflow-hidden border-2 border-[#111827] bg-slate-900">
                  <img
                    src="./media/pbl5-prototype.jpg"
                    alt="Mạch nguyên mẫu PBL5 1S1P với 6 điểm chạm linh kiện"
                    className="w-full h-auto block"
                  />
                  {HOTSPOTS.map((pin) => {
                    const selected = activePin.id === pin.id;
                    return (
                      <button
                        key={pin.id}
                        type="button"
                        onClick={() => setActivePin(pin)}
                        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full font-mono-tech text-xs font-extrabold border-2 border-[#111827] flex items-center justify-center cursor-pointer transition-transform ${
                          selected
                            ? 'bg-[#E85D3F] text-white scale-125 shadow-[0_0_0_4px_rgba(245,184,46,0.65)]'
                            : 'bg-[#F5B82E] text-[#111827] hover:scale-110'
                        }`}
                        title={pin.name}
                      >
                        {pin.id}
                      </button>
                    );
                  })}
                </div>

                <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[5px] p-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-mono-tech text-[10px] font-bold text-[#E85D3F]">
                      ĐIỂM CHẠM #{activePin.id} / 6 · CHẠM CÁC SỐ TRÊN ẢNH
                    </div>
                    <div className="font-display font-extrabold text-sm text-[#111827]">
                      {activePin.name}
                    </div>
                    <div className="text-xs text-slate-600">{activePin.role}</div>
                  </div>
                  <EvidenceBadge code="LB/TECH" />
                </div>
              </div>
            )}

            {/* Tab 2: Architecture Diagram */}
            {viewTab === 'arch' && (
              <div className="p-4 space-y-3">
                <div className="rounded-[5px] overflow-hidden border-2 border-[#111827] bg-white">
                  <img
                    src="./media/architecture-level1.png"
                    alt="Kiến trúc hệ thống SmartBMS-AI từ F1 đến F5"
                    className="w-full h-auto block"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="bg-[#E8F3EC] p-2.5 rounded border border-[#0D9488]/40">
                    <div className="font-mono-tech text-[10px] font-bold text-[#0F766E]">
                      LỚP PHẦN CỨNG
                    </div>
                    <div className="font-bold text-[#111827]">BQ76952 + 8 MOSFET</div>
                    <div className="text-[11px] text-slate-600">Ngắt độc lập 100%</div>
                  </div>
                  <div className="bg-[#FAF7F2] p-2.5 rounded border border-slate-300">
                    <div className="font-mono-tech text-[10px] font-bold text-slate-500">
                      LỚP TRÍ TUỆ
                    </div>
                    <div className="font-bold text-[#111827]">EKF + RF SOH</div>
                    <div className="text-[11px] text-slate-600">0,8973 pp (LFP 30°C)</div>
                  </div>
                  <div className="bg-[#FEF3C7] p-2.5 rounded border border-[#D97706]/40">
                    <div className="font-mono-tech text-[10px] font-bold text-[#B45309]">
                      LỚP ỨNG DỤNG
                    </div>
                    <div className="font-bold text-[#111827]">SmartBMS App VN</div>
                    <div className="text-[11px] text-slate-600">Offline-first Event Log</div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Honest Competitor Benchmark */}
            {viewTab === 'bench' && (
              <div className="p-4 sm:p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-display font-bold text-sm text-[#111827]">
                    Khung giá tham chiếu BMS 48V–40A (VNĐ / bộ)
                  </div>
                  <EvidenceBadge code="E2" />
                </div>

                <div className="space-y-2.5">
                  {BENCHMARKS.map((b) => {
                    const pct = Math.round((b.price / 1050) * 100);
                    return (
                      <div
                        key={b.name}
                        className={`p-3 rounded-[5px] border-2 ${
                          b.highlight
                            ? 'bg-[#E8F3EC] border-[#0D9488]'
                            : 'bg-[#FAF7F2] border-slate-200'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                          <span className="font-display font-bold text-xs sm:text-sm text-[#111827]">
                            {b.name}
                          </span>
                          <span
                            className={`font-mono-tech text-xs font-extrabold ${
                              b.highlight ? 'text-[#0F766E]' : 'text-slate-700'
                            }`}
                          >
                            {b.priceLabel}
                          </span>
                        </div>
                        <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden mb-1.5">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${pct}%`,
                              backgroundColor: b.highlight ? '#0D9488' : '#334155',
                            }}
                          />
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-600">
                          <span>{b.tag}</span>
                          <span
                            className={`font-mono-tech text-[10px] font-bold px-1.5 py-0.5 rounded ${
                              b.highlight
                                ? 'bg-[#FEF3C7] text-[#92400E]'
                                : 'bg-white text-slate-500 border border-slate-200'
                            }`}
                          >
                            {b.status}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-start gap-2 text-[11px] text-slate-600 bg-[#FEF3C7]/60 p-2.5 rounded border border-[#D97706]/30">
                  <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                  <span>
                    Đối chiếu sòng phẳng theo datasheet <code>BS1–BS3</code>: giá đối thủ là giá lẻ
                    công khai, giá SmartBMS là sỉ B2B (mẫu 990k); chưa có dữ liệu test đối đầu trực
                    tiếp tại cùng bàn tải.
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
