import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Coins, ShieldAlert, Sliders, TrendingDown } from 'lucide-react';
import { EvidenceBadge, Eyebrow } from '../ui/Primitives';

const BOM_ITEMS = [
  { name: 'MOSFET 80–100V + Shunt + Buck', cost: 120, color: '#E85D3F' },
  { name: 'ESP32-S3-WROOM-1 (LCSC)', cost: 95, color: '#0D9488' },
  { name: 'TI BQ76952 AFE 13S–16S', cost: 65, color: '#2DD4BF' },
  { name: 'Nhôm định hình A6063-T5 ĐN', cost: 55, color: '#F5B82E' },
  { name: 'Dây lực + Giắc + 3× NTC', cost: 50, color: '#38BDF8' },
  { name: 'PCB 4 lớp đồng 2oz (V-cut)', cost: 45, color: '#A78BFA' },
];

const SEED_SLICES = [
  { label: 'Bù lỗ vận hành Y1 (Q1–Q3)', val: 33.6, color: '#E85D3F' },
  { label: 'CAPEX QC 14 + MVP 11 + Jig/IP 5', val: 30.0, color: '#F5B82E' },
  { label: 'NWC lô 50 bộ (gồm 4 bộ đổi)', val: 24.25, color: '#2DD4BF' },
  { label: 'Đệm thanh khoản (1 tháng F₁)', val: 8.4, color: '#38BDF8' },
];

const FULL_UNIT_COST = [
  { y: 'Y1 (240)', cost: 1032, status: 'Lỗ −182k/bộ' },
  { y: 'Y2 (420)', cost: 834, status: 'Có lãi EBIT!' },
  { y: 'Y3 (540)', cost: 822, status: '+28k EBIT' },
  { y: 'Y4 (660)', cost: 761, status: 'Biên 10,5%' },
];

export const FinancePaybackSection: React.FC = () => {
  const [priceK, setPriceK] = useState(850); // k VND
  const [varCostK, setVarCostK] = useState(570); // k VND

  const cmK = priceK - varCostK;
  const cmPct = priceK > 0 ? (cmK / priceK) * 100 : 0;

  // Step-Fixed logic: F1 = 8.40M (<=40 units/mo), F2 = 10.50M (41-75 units/mo)
  const f1 = 8400; // k VND
  const f2 = 10500; // k VND
  const rawBepF1 = cmK > 0 ? Math.ceil(f1 / cmK) : 999;
  const jumpedToF2 = rawBepF1 > 40;
  const effectiveBep = cmK > 0 ? (jumpedToF2 ? Math.ceil(f2 / cmK) : rawBepF1) : 999;
  const unviable = cmK <= 0 || effectiveBep > 75 || priceK < 780;

  return (
    <section id="cost" className="pitch-scene bg-[#111827] text-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <Eyebrow text="07 · C$ · ĐOÀN ANH KHOA (SPEAKER #7) · CHI PHÍ, HÒA VỐN & VỐN MỒI" dark accent="coral" />
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white leading-tight">
              Kinh tế đơn vị tinh gọn, Định phí nhảy bậc &amp; Vốn mồi 96,25 triệu
            </h2>
          </div>
          <div className="font-mono-tech text-xs font-bold bg-[#F5B82E] text-[#111827] px-3 py-1.5 rounded-[4px]">
            HOÀN VỐN SAU THUẾ: 3,42–3,89 NĂM · IRR 17,4%
          </div>
        </div>

        {/* TOP ROW: Unit Economics/BOM + Seed Capital & Full Unit Cost */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* LEFT: Unit Economics & BOM 430k */}
          <div className="lg:col-span-6 bg-slate-900 border-2 border-slate-700 rounded-[8px] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-base text-white">
                Cấu trúc 850k/bộ: BOM 430k + Phi-BOM 140k + CM 280k
              </h3>
              <EvidenceBadge code="EST" dark />
            </div>

            {/* 850k Stacked Bar */}
            <div className="space-y-1.5">
              <div className="h-8 w-full rounded-[5px] overflow-hidden flex font-mono-tech text-[11px] font-extrabold border border-white/20">
                <div
                  className="bg-[#E85D3F] text-white flex items-center justify-center"
                  style={{ width: '50.6%' }}
                >
                  BOM 430k
                </div>
                <div
                  className="bg-[#F5B82E] text-[#111827] flex items-center justify-center"
                  style={{ width: '16.5%' }}
                >
                  140k
                </div>
                <div
                  className="bg-[#0D9488] text-white flex items-center justify-center"
                  style={{ width: '32.9%' }}
                >
                  CM 280k (32,9%)
                </div>
              </div>
              <div className="text-[11px] text-slate-400">
                Phi-BOM 140k = SMT/phủ chống ẩm <strong>55k</strong> + QC 30p <strong>30k</strong> +
                Đóng gói/giao <strong>20k</strong> + Quỹ BH <strong>35k</strong> (4,12%).
              </div>
            </div>

            {/* 6 Reconciled BOM Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
              {BOM_ITEMS.map((b) => (
                <div
                  key={b.name}
                  className="bg-slate-800/90 border border-slate-700 rounded p-2.5 space-y-1"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: b.color }}
                    />
                    <span className="font-mono-tech text-xs font-extrabold text-white">
                      {b.cost}k đ
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-300 leading-tight">{b.name}</div>
                </div>
              ))}
            </div>

            {/* Full Unit Cost Drop */}
            <div className="pt-3 border-t border-slate-700 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-200 flex items-center gap-1.5">
                  <TrendingDown className="w-4 h-4 text-[#2DD4BF]" />
                  <span>Giá thành toàn phần (gồm F/Q + Khấu hao 10 tr/năm)</span>
                </span>
                <span className="font-mono-tech text-[10px] text-[#F5B82E]">Vạch bán: 850k</span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center">
                {FULL_UNIT_COST.map((u) => (
                  <div
                    key={u.y}
                    className={`rounded p-2 border ${
                      u.cost <= 850
                        ? 'bg-teal-950/60 border-[#2DD4BF]/50'
                        : 'bg-slate-800 border-slate-700'
                    }`}
                  >
                    <div className="font-mono-tech text-[10px] text-slate-400">{u.y}</div>
                    <div
                      className={`font-mono-tech text-sm font-extrabold ${
                        u.cost <= 850 ? 'text-[#2DD4BF]' : 'text-rose-400'
                      }`}
                    >
                      {u.cost}k
                    </div>
                    <div className="text-[10px] text-slate-300">{u.status}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Seed Capital 96.25M + 4-Year Cashflow */}
          <div className="lg:col-span-6 bg-slate-900 border-2 border-slate-700 rounded-[8px] p-5 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-extrabold text-base text-white flex items-center gap-2">
                  <Coins className="w-4 h-4 text-[#F5B82E]" />
                  <span>Vốn mồi 96,25 triệu = 13,75 tr × 7 thành viên</span>
                </h3>
                <EvidenceBadge code="EST" dark />
              </div>

              {/* Stacked Seed Bar */}
              <div className="h-7 w-full rounded-[5px] overflow-hidden flex border border-white/20">
                {SEED_SLICES.map((s) => (
                  <div
                    key={s.label}
                    style={{
                      width: `${(s.val / 96.25) * 100}%`,
                      backgroundColor: s.color,
                    }}
                    title={`${s.label}: ${s.val} triệu`}
                  />
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {SEED_SLICES.map((s) => (
                  <div
                    key={s.label}
                    className="bg-slate-800/80 border border-slate-700 rounded p-2.5 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-3 h-3 rounded-[2px] shrink-0"
                        style={{ backgroundColor: s.color }}
                      />
                      <span className="text-slate-200 leading-tight">{s.label}</span>
                    </div>
                    <span className="font-mono-tech font-extrabold text-white shrink-0">
                      {s.val.toFixed(2).replace('.', ',')} tr
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4-Year Cumulative Cashflow Track */}
            <div className="pt-3 border-t border-slate-700 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                <span className="font-bold text-slate-200">
                  Dòng tiền sau thuế lũy kế (Thuế TNDN Y4: 7,44 tr sau chuyển lỗ)
                </span>
                <span className="font-mono-tech text-[11px] font-bold text-[#2DD4BF]">
                  NPV(10%): +7,35 tr
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5 text-center font-mono-tech">
                {[
                  { y: 'Y0', v: '−30,0', pos: false },
                  { y: 'Y1', v: '−63,6', pos: false },
                  { y: 'Y2', v: '−46,8', pos: false },
                  { y: 'Y3', v: '−21,6', pos: false },
                  { y: 'Y4', v: '+29,8', pos: true },
                ].map((c) => (
                  <div
                    key={c.y}
                    className={`rounded py-2 px-1 border ${
                      c.pos
                        ? 'bg-[#0D9488] text-white border-[#2DD4BF]'
                        : 'bg-slate-800 text-slate-200 border-slate-700'
                    }`}
                  >
                    <div className="text-[10px] opacity-75">{c.y}</div>
                    <div className="text-xs font-extrabold">{c.v} tr</div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-400">
                Định phí tiền mặt: <strong>F₁ = 8,40 tr/tháng</strong> (≤40 bộ · Sweat Equity + 2 phụ
                cấp 3,8 tr + phòng QC 2,0 tr) → nhảy <strong>F₂ = 10,50 tr/tháng</strong> từ Năm 3
                (41–75 bộ).
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM ROW: Interactive Step-Fixed Break-Even & ±20% Stress-Test Simulator */}
        <div className="bg-slate-900 border-2 border-[#0D9488] rounded-[8px] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#2DD4BF]" />
              <h3 className="font-display font-extrabold text-base sm:text-lg text-white">
                Mô phỏng Điểm hòa vốn nhảy bậc (F₁ → F₂) &amp; Kiểm tra Stress ±20%
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Cơ sở (850k / 570k)', p: 850, v: 570 },
                { label: 'Sàn giá 780k', p: 780, v: 570 },
                { label: 'BOM +20% (Nhảy F₂)', p: 850, v: 656 },
                { label: 'Ép giá −20% (Pivot)', p: 680, v: 570 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setPriceK(preset.p);
                    setVarCostK(preset.v);
                  }}
                  className="px-2.5 py-1 rounded bg-slate-800 hover:bg-[#F5B82E] hover:text-[#111827] text-[11px] font-bold text-slate-200 border border-slate-600 cursor-pointer transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Sliders */}
            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-300">Giá bán sỉ B2B (sàn cứng ≥ 780k)</span>
                  <span className="font-mono-tech text-[#2DD4BF]">{priceK}k đ/bộ</span>
                </div>
                <input
                  type="range"
                  min={680}
                  max={990}
                  step={10}
                  value={priceK}
                  onChange={(e) => setPriceK(Number(e.target.value))}
                  className="w-full accent-[#2DD4BF] cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-300">Biến phí đơn vị v (cơ sở 570k)</span>
                  <span className="font-mono-tech text-[#F5B82E]">{varCostK}k đ/bộ</span>
                </div>
                <input
                  type="range"
                  min={480}
                  max={680}
                  step={2}
                  value={varCostK}
                  onChange={(e) => setVarCostK(Number(e.target.value))}
                  className="w-full accent-[#F5B82E] cursor-pointer"
                />
              </div>
            </div>

            {/* Live KPI Readouts */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-slate-800 rounded-[6px] p-3.5 border border-slate-700">
                <div className="font-mono-tech text-[10px] text-slate-400 uppercase">
                  SỐ DƯ ĐẢM PHÍ (CM)
                </div>
                <div className="font-display font-extrabold text-2xl text-white mt-0.5">
                  {cmK}k đ
                </div>
                <div className="font-mono-tech text-[11px] text-[#2DD4BF]">
                  Biên: {cmPct.toFixed(1).replace('.', ',')}%
                </div>
              </div>

              <div className="bg-slate-800 rounded-[6px] p-3.5 border border-slate-700">
                <div className="font-mono-tech text-[10px] text-slate-400 uppercase">
                  ĐIỂM HÒA VỐN TIỀN MẶT
                </div>
                <div
                  className={`font-display font-extrabold text-2xl mt-0.5 ${
                    unviable
                      ? 'text-rose-400'
                      : jumpedToF2
                        ? 'text-[#F5B82E]'
                        : 'text-[#2DD4BF]'
                  }`}
                >
                  {cmK > 0 ? `${effectiveBep} bộ/th` : 'Không hòa'}
                </div>
                <div className="font-mono-tech text-[11px] text-slate-300">
                  Áp dụng: {jumpedToF2 ? 'Bậc 2 (10,5 tr)' : 'Bậc 1 (8,4 tr)'}
                </div>
              </div>

              <div
                className={`col-span-2 sm:col-span-1 rounded-[6px] p-3.5 border flex flex-col justify-center gap-1 ${
                  unviable
                    ? 'bg-rose-950/70 border-rose-500 text-rose-100'
                    : jumpedToF2
                      ? 'bg-amber-950/70 border-[#F5B82E] text-amber-100'
                      : 'bg-teal-950/70 border-[#2DD4BF] text-teal-100'
                }`}
              >
                <div className="font-mono-tech text-[10px] font-extrabold uppercase flex items-center gap-1">
                  {unviable ? (
                    <>
                      <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                      <span>VƯỢT NGƯỠNG</span>
                    </>
                  ) : jumpedToF2 ? (
                    <>
                      <AlertTriangle className="w-3.5 h-3.5 text-[#F5B82E]" />
                      <span>NHẢY BẬC F₂</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2DD4BF]" />
                      <span>TRONG VÙNG AN TOÀN</span>
                    </>
                  )}
                </div>
                <div className="text-[11px] leading-snug">
                  {unviable
                    ? 'Giá < 780k hoặc vượt trần 75 bộ → Dừng bán phá giá, kích hoạt Pivot PA2 (2,5 tr).'
                    : jumpedToF2
                      ? 'Vượt trần 40 bộ Bậc 1 nên định phí tự động nhảy 10,5 tr/tháng.'
                      : 'Nằm gọn dưới trần 40 bộ Bậc 1; Q4 Năm 1 chạm mốc hòa vốn.'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
