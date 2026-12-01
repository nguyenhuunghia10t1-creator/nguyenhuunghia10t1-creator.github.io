import React, { useState } from 'react';
import { Activity, Calculator, CheckCircle2, FileText, ShieldAlert, ShieldCheck, Sliders, Smartphone } from 'lucide-react';
import { EvidenceBadge, Eyebrow } from '../ui/Primitives';

const STEPS = [
  { num: '01', title: 'Đấu giắc chuẩn', desc: 'Dây lực hàn sẵn + giắc chống ngược + 3× NTC' },
  { num: '02', title: 'Preset ≤ 5 phút', desc: 'Chọn 13S–16S NMC/LFP 1 chạm trên App VN' },
  { num: '03', title: 'Ghi Event Log', desc: 'Lưu sự kiện quá dòng, nhiệt, sụt áp offline BLE' },
  { num: '04', title: 'Bàn giao & Tra lỗi', desc: 'Xuất biên bản cho khách · Phân định bảo hành 3 bước' },
];

const GUARD_MODES = [
  {
    id: 'VALID',
    label: 'VALID · Đủ điều kiện',
    badgeBg: '#0D9488',
    v: '51,42 V (16S LFP)',
    i: '−18,5 A',
    t: '30,2 °C',
    soh: '94,2% ± 0,9 pp',
    hw: 'TI BQ76952: BÌNH THƯỜNG',
    aiNote: 'Đúng miền LFP @30°C đã thẩm định PBL5 → Hiển thị đầy đủ SOC, SOH và xuất biên bản.',
  },
  {
    id: 'OOD',
    label: 'OOD · Ngoài miền dữ liệu',
    badgeBg: '#D97706',
    v: '54,10 V (14S NMC)',
    i: '−32,0 A',
    t: '48,6 °C',
    soh: 'KHÓA CHỈ SỐ AI',
    hw: 'TI BQ76952: ĐANG BẢO VỆ ĐỘC LẬP',
    aiNote: 'Nhiệt độ/hóa học lệch miền huấn luyện → EvaluationGuard ẩn SOH để không đoán bừa; bảo vệ phần cứng vẫn hoạt động 100%.',
  },
  {
    id: 'STALE',
    label: 'STALE · Mất mẫu cảm biến',
    badgeBg: '#E85D3F',
    v: 'Mất gói BLE > 5s',
    i: '—',
    t: 'NTC #2 hở mạch',
    soh: 'TẠM DỪNG AI',
    hw: 'TI BQ76952: NGẮT AN TOÀN PHẦN CỨNG',
    aiNote: 'Cảm biến bất thường → Ghi mã lỗi vào Event Log & cảnh báo kỹ thuật viên, không dựa vào AI để quyết định cắt tải.',
  },
];

export const DiagnosticLoopSection: React.FC = () => {
  const [simTab, setSimTab] = useState<'roi' | 'guard'>('roi');
  const [guardMode, setGuardMode] = useState(GUARD_MODES[0]);

  // Interactive Workshop ROI (V_net) sliders
  const [batchSize, setBatchSize] = useState(10);
  const [packUpsell, setPackUpsell] = useState(300); // k VND added to premium pack
  const [avoidedClaims, setAvoidedClaims] = useState(2); // cases per batch
  const claimCost = 2000; // 2.0M VND avg within 1.5-3.0M

  const grossDeltaPerUnit = 430; // 850k SmartBMS vs 420k JBD
  const netDeltaPerUnit = Math.max(0, grossDeltaPerUnit - packUpsell);
  const totalNetDelta = (netDeltaPerUnit * batchSize) / 1000; // triệu
  const totalGrossDelta = (grossDeltaPerUnit * batchSize) / 1000; // triệu
  const warrantySaved = (avoidedClaims * claimCost) / 1000; // triệu
  const vNetWithUpsell = warrantySaved - totalNetDelta;
  const vNetPure = warrantySaved - totalGrossDelta;

  return (
    <section id="workflow" className="pitch-scene bg-[#E8F3EC] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="max-w-3xl">
          <Eyebrow text="KHỐI 2 · DEMO · LÊ THANH LÂM · HIỆU QUẢ KINH TẾ & AN TOÀN AI" accent="teal" />
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#111827] leading-tight">
            Từ bàn lắp ráp đến bài toán lãi ròng của chủ xưởng
          </h2>
        </div>

        {/* 4-Step Horizontal Loop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {STEPS.map((st) => (
            <div key={st.num} className="tactile-card p-4 bg-white space-y-1.5">
              <div className="font-mono-tech text-xs font-extrabold text-[#E85D3F]">BƯỚC {st.num}</div>
              <div className="font-display font-extrabold text-base text-[#111827]">{st.title}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>

        {/* Dual Interactive Simulator Card */}
        <div className="tactile-card bg-white overflow-hidden">
          {/* Switcher Header */}
          <div className="bg-[#111827] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSimTab('roi')}
                className={`px-3.5 py-2 rounded-[4px] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  simTab === 'roi'
                    ? 'bg-[#F5B82E] text-[#111827]'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Máy tính Lãi ròng Xưởng (850k vs JBD 420k)</span>
              </button>
              <button
                type="button"
                onClick={() => setSimTab('guard')}
                className={`px-3.5 py-2 rounded-[4px] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  simTab === 'guard'
                    ? 'bg-[#2DD4BF] text-[#111827]'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>Mô phỏng EvaluationGuard (VALID / OOD / STALE)</span>
              </button>
            </div>
            <span className="font-mono-tech text-[10px] text-slate-400 uppercase hidden md:inline">
              TƯƠNG TÁC TRỰC TIẾP TRÊN MÁY CHIẾU HOẶC ĐIỆN THOẠI
            </span>
          </div>

          {/* SIMULATOR 1: Workshop ROI (V_net) */}
          {simTab === 'roi' && (
            <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-extrabold text-base text-[#111827] flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-[#E85D3F]" />
                    <span>Kéo thử giả định của chủ xưởng</span>
                  </h3>
                  <EvidenceBadge code="EST" />
                </div>

                {/* Slider 1 */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span>Quy mô lô nhập (MOQ 5–30 bộ)</span>
                    <span className="font-mono-tech text-[#0F766E]">{batchSize} bộ</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={30}
                    step={5}
                    value={batchSize}
                    onChange={(e) => setBatchSize(Number(e.target.value))}
                    className="w-full accent-[#0D9488] cursor-pointer"
                  />
                </div>

                {/* Slider 2 */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span>Phụ thu bán gói “Pin SmartBMS” (+0k đến +350k/pack)</span>
                    <span className="font-mono-tech text-[#0F766E]">+{packUpsell}k / pack</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={350}
                    step={50}
                    value={packUpsell}
                    onChange={(e) => setPackUpsell(Number(e.target.value))}
                    className="w-full accent-[#0D9488] cursor-pointer"
                  />
                </div>

                {/* Slider 3 */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span>Số ca bảo hành oan tránh được (mức 2,0 tr/ca)</span>
                    <span className="font-mono-tech text-[#E85D3F]">{avoidedClaims} ca</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={5}
                    step={1}
                    value={avoidedClaims}
                    onChange={(e) => setAvoidedClaims(Number(e.target.value))}
                    className="w-full accent-[#E85D3F] cursor-pointer"
                  />
                </div>

                <p className="text-[11px] text-slate-500">
                  Công thức khối VP: <code>V_net = S_bảo_hành − ΔC</code> (minh họa chênh lệch{' '}
                  <code>850k − 420k = 430k/bộ</code> trên pack 5,5–9,0 triệu; chưa cộng tiết kiệm
                  giờ test).
                </p>
              </div>

              {/* Right Result Panel */}
              <div className="lg:col-span-6 grid grid-cols-2 gap-3">
                <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[6px] p-4">
                  <div className="font-mono-tech text-[10px] font-bold text-slate-500 uppercase">
                    CHÊNH RÒNG / BỘ SAU PHỤ THU
                  </div>
                  <div className="font-display font-extrabold text-2xl text-[#111827] mt-1">
                    {netDeltaPerUnit}k đ
                  </div>
                  <div className="text-[11px] text-slate-600 mt-0.5">
                    Giảm từ 430k gốc xuống còn {netDeltaPerUnit}k/pack
                  </div>
                </div>

                <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[6px] p-4">
                  <div className="font-mono-tech text-[10px] font-bold text-slate-500 uppercase">
                    TRÁNH LỖ BẢO HÀNH
                  </div>
                  <div className="font-display font-extrabold text-2xl text-[#0F766E] mt-1">
                    +{warrantySaved.toFixed(1).replace('.', ',')} tr
                  </div>
                  <div className="text-[11px] text-slate-600 mt-0.5">
                    {avoidedClaims} ca × 2,0 triệu/ca [H]
                  </div>
                </div>

                <div
                  className={`col-span-2 rounded-[6px] border-2 border-[#111827] p-4 flex flex-wrap items-center justify-between gap-3 ${
                    vNetWithUpsell >= 0 ? 'bg-[#111827] text-white' : 'bg-[#FEF3C7] text-[#111827]'
                  }`}
                >
                  <div>
                    <div className="font-mono-tech text-[10px] font-bold uppercase opacity-75">
                      LỢI ÍCH KINH TẾ RÒNG CỦA XƯỞNG (LÔ {batchSize} BỘ)
                    </div>
                    <div
                      className={`font-display font-extrabold text-3xl mt-0.5 ${
                        vNetWithUpsell >= 0 ? 'text-[#2DD4BF]' : 'text-[#E85D3F]'
                      }`}
                    >
                      {vNetWithUpsell >= 0 ? '+' : ''}
                      {vNetWithUpsell.toFixed(2).replace('.', ',')} triệu
                    </div>
                  </div>
                  <div className="text-xs opacity-85 max-w-[230px]">
                    {packUpsell > 0 ? (
                      <>
                        Nếu <strong>không thu phụ thu</strong> (0k): V_net thuần ={' '}
                        <strong>
                          {vNetPure >= 0 ? '+' : ''}
                          {vNetPure.toFixed(2).replace('.', ',')} tr
                        </strong>
                      </>
                    ) : (
                      <>Ở mức 0k phụ thu, cần tránh 2–3 ca trên lô 10 bộ để hòa chi phí chênh.</>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SIMULATOR 2: EvaluationGuard States */}
          {simTab === 'guard' && (
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap gap-2">
                {GUARD_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setGuardMode(m)}
                    className={`px-3.5 py-2 rounded-[5px] border-2 text-xs font-mono-tech font-extrabold cursor-pointer transition-all ${
                      guardMode.id === m.id
                        ? 'bg-[#111827] text-white border-[#111827] shadow-[3px_3px_0px_#0D9488]'
                        : 'bg-[#FAF7F2] text-slate-700 border-slate-300 hover:border-[#111827]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
                {/* Mock App Screen */}
                <div className="md:col-span-5 bg-[#111827] text-white rounded-[6px] p-4 space-y-3 border-2 border-[#111827]">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-bold text-slate-300">
                      <Smartphone className="w-3.5 h-3.5 text-[#2DD4BF]" />
                      SMARTBMS APP · BLE
                    </span>
                    <span
                      className="font-mono-tech text-[10px] font-extrabold px-2 py-0.5 rounded text-white"
                      style={{ backgroundColor: guardMode.badgeBg }}
                    >
                      {guardMode.id}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center font-mono-tech">
                    <div className="bg-slate-800 rounded p-2">
                      <div className="text-[9px] text-slate-400">ĐIỆN ÁP</div>
                      <div className="text-xs font-bold text-white mt-0.5">{guardMode.v}</div>
                    </div>
                    <div className="bg-slate-800 rounded p-2">
                      <div className="text-[9px] text-slate-400">DÒNG XẢ</div>
                      <div className="text-xs font-bold text-white mt-0.5">{guardMode.i}</div>
                    </div>
                    <div className="bg-slate-800 rounded p-2">
                      <div className="text-[9px] text-slate-400">NHIỆT ĐỘ</div>
                      <div className="text-xs font-bold text-[#F5B82E] mt-0.5">{guardMode.t}</div>
                    </div>
                  </div>

                  <div className="bg-slate-800/90 rounded p-3 flex items-center justify-between">
                    <span className="text-xs text-slate-300">Ước lượng SOH AI:</span>
                    <span
                      className="font-mono-tech text-sm font-extrabold"
                      style={{ color: guardMode.id === 'VALID' ? '#2DD4BF' : '#F5B82E' }}
                    >
                      {guardMode.soh}
                    </span>
                  </div>
                </div>

                {/* Engineering Explanation */}
                <div className="md:col-span-7 bg-[#FAF7F2] border-2 border-[#111827] rounded-[6px] p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-extrabold text-[#0F766E]">
                      <ShieldCheck className="w-4 h-4" />
                      <span>{guardMode.hw}</span>
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">{guardMode.aiNote}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-dashed border-slate-300 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      {guardMode.id === 'VALID' ? (
                        <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
                      ) : (
                        <ShieldAlert className="w-4 h-4 text-[#E85D3F]" />
                      )}
                      <span>110/110 pytest PASS · Không đoán bừa ngoài miền dữ liệu</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-bold">
                      <FileText className="w-3.5 h-3.5" />
                      <span>Event Log tự động lưu</span>
                    </span>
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
