import React, { useState } from 'react';
import { AlertTriangle, BarChart3, CheckCircle2, CreditCard, TrendingUp } from 'lucide-react';
import { EvidenceBadge, Eyebrow } from '../ui/Primitives';

const FOUR_YEAR = [
  { label: 'Năm 1', scope: 'ĐN lõi · 1→3 xưởng', units: 240, rev: 204, ebitda: -33.6 },
  { label: 'Năm 2', scope: 'ĐN mới · 4 xưởng', units: 420, rev: 357, ebitda: 16.8 },
  { label: 'Năm 3', scope: 'Miền Trung · 6 xưởng', units: 540, rev: 459, ebitda: 25.2 },
  { label: 'Năm 4', scope: 'Miền Trung · 8 xưởng', units: 660, rev: 561, ebitda: 58.8 },
];

const Y1_QUARTERS = [
  { label: 'Quý 1', scope: '1 xưởng Anchor', units: 30, rev: 25.5, ebitda: -16.8 },
  { label: 'Quý 2', scope: '2 xưởng', units: 48, rev: 40.8, ebitda: -11.76 },
  { label: 'Quý 3', scope: '3 xưởng', units: 72, rev: 61.2, ebitda: -5.04 },
  { label: 'Quý 4', scope: '3 xưởng · Hòa vốn!', units: 90, rev: 76.5, ebitda: 0.0 },
];

const CONSERVATIVE = [
  { label: 'Năm 1', scope: 'Đứng yên 10 bộ/tháng', units: 120, rev: 102, ebitda: -67.2 },
  { label: 'Năm 2', scope: 'Tăng chậm +10%', units: 132, rev: 112.2, ebitda: -63.84 },
  { label: 'Năm 3', scope: 'Chưa mở Miền Trung', units: 145, rev: 123.25, ebitda: -60.2 },
];

export const RevenueSection: React.FC = () => {
  const [chartTab, setChartTab] = useState<'4y' | 'y1' | 'stress'>('4y');

  const data =
    chartTab === '4y' ? FOUR_YEAR : chartTab === 'y1' ? Y1_QUARTERS : CONSERVATIVE;
  const maxRev = chartTab === '4y' ? 600 : chartTab === 'y1' ? 90 : 150;

  return (
    <section id="revenue" className="pitch-scene bg-[#111827] text-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <Eyebrow text="KHỐI 5 · R$ · PHẠM TRÀ ĐÌNH BẢO · DÒNG DOANH THU & ĐỊNH GIÁ" dark accent="teal" />
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white leading-tight">
              100% Bán đứt B2B giá 850k — tăng từ 204 lên 561 triệu sau 4 năm
            </h2>
          </div>
          <div className="font-mono-tech text-xs font-bold bg-[#0D9488] text-white px-3 py-1.5 rounded-[4px]">
            TỔNG 3 NĂM ĐẦU: 1.020 TRIỆU [EST]
          </div>
        </div>

        {/* Top 3 Pricing & Terms Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-900 border-2 border-[#2DD4BF] rounded-[6px] p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] font-bold text-[#2DD4BF] uppercase">
                SỈ B2B CHỦ LỰC (NĂM 1)
              </span>
              <EvidenceBadge code="EST" dark />
            </div>
            <div className="font-display font-extrabold text-3xl text-white">850.000 đ</div>
            <div className="text-xs text-slate-300">
              Chưa VAT · MOQ <strong>5–10 bộ/đơn</strong> (minh họa có VAT 10%: 935k)
            </div>
          </div>

          <div className="bg-slate-900 border-2 border-slate-700 rounded-[6px] p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] font-bold text-[#F5B82E] uppercase">
                LÔ LẮP THỬ (1–4 BỘ)
              </span>
              <EvidenceBadge code="H" dark />
            </div>
            <div className="font-display font-extrabold text-3xl text-[#F5B82E]">990.000 đ</div>
            <div className="text-xs text-slate-300">
              Khấu trừ phần chênh <strong>140k/bộ</strong> vào đơn sỉ định kỳ đầu tiên
            </div>
          </div>

          <div className="bg-slate-900 border-2 border-slate-700 rounded-[6px] p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5" />
                <span>THANH TOÁN &amp; HỢP ĐỒNG</span>
              </span>
              <EvidenceBadge code="EST" dark />
            </div>
            <div className="font-display font-extrabold text-3xl text-white">50% / 50%</div>
            <div className="text-xs text-slate-300">
              Đơn 10 bộ: <strong>4,25 tr cọc</strong> + <strong>4,25 tr nghiệm thu</strong> (Công ty
              TNHH TT 132)
            </div>
          </div>
        </div>

        {/* Interactive Revenue Bar Chart */}
        <div className="bg-slate-900/95 border-2 border-slate-700 rounded-[8px] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#2DD4BF]" />
              <h3 className="font-display font-extrabold text-base text-white">
                Dự phóng Sản lượng &amp; Doanh thu thuần (R = 0,85 × Q · triệu đồng)
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: '4y', label: '4 Năm Cơ sở (240→660)' },
                { id: 'y1', label: '4 Quý Năm 1 (Hòa vốn Q4)' },
                { id: 'stress', label: 'Thận trọng (120→145)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setChartTab(tab.id as '4y' | 'y1' | 'stress')}
                  className={`px-3 py-1.5 rounded-[4px] text-xs font-bold cursor-pointer transition-colors ${
                    chartTab === tab.id
                      ? 'bg-[#F5B82E] text-[#111827]'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Bars */}
          <div className={`grid gap-4 items-end pt-3 ${data.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1 sm:grid-cols-3'}`}>
            {data.map((item) => {
              const barPct = Math.max(14, Math.round((item.rev / maxRev) * 100));
              const isPos = item.ebitda >= 0;
              return (
                <div
                  key={item.label}
                  className="bg-slate-800/70 border border-slate-700 rounded-[6px] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-extrabold text-[#F5B82E]">
                        {item.label}
                      </span>
                      <span className="font-mono-tech text-[11px] font-bold text-slate-300">
                        {item.units} bộ
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400">{item.scope}</div>
                  </div>

                  {/* Bar visual */}
                  <div className="h-32 flex items-end">
                    <div
                      className="w-full rounded-t-[4px] transition-all duration-300 flex items-end justify-center pb-2 font-mono-tech text-xs font-extrabold text-[#111827]"
                      style={{
                        height: `${barPct}%`,
                        backgroundColor:
                          chartTab === 'stress'
                            ? '#E85D3F'
                            : isPos
                              ? '#2DD4BF'
                              : '#F5B82E',
                      }}
                    >
                      {item.rev.toFixed(item.rev % 1 === 0 ? 0 : 1).replace('.', ',')} tr
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-700 text-[11px]">
                    <span className="text-slate-400">EBITDA:</span>
                    <span
                      className={`font-mono-tech font-extrabold ${
                        item.ebitda > 0
                          ? 'text-[#2DD4BF]'
                          : item.ebitda === 0
                            ? 'text-[#F5B82E]'
                            : 'text-rose-400'
                      }`}
                    >
                      {item.ebitda > 0 ? '+' : ''}
                      {item.ebitda.toFixed(2).replace('.', ',')} tr
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Contextual Takeaway */}
          {chartTab === 'stress' ? (
            <div className="bg-rose-950/60 border border-rose-500/50 rounded-[5px] p-3 flex items-start gap-2.5 text-xs text-rose-100">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>
                <strong>Kết luận sống còn:</strong> Nếu đứng yên ở <strong>120 bộ/năm</strong> sẽ lỗ
                vận hành <strong>67,2 tr/năm</strong> (muốn hòa vốn phải bán 1,41 tr — gấp 3,36 lần
                JBD). Do đó <strong>mở rộng Đà Nẵng mới &amp; Miền Trung từ Năm 2 là bắt buộc</strong>.
              </span>
            </div>
          ) : (
            <div className="bg-slate-800/80 border border-slate-700 rounded-[5px] p-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                <span>
                  <strong>100% doanh thu cơ sở</strong> đến từ bán mạch kèm App — phụ kiện cáp/giắc
                  (Y2–3) &amp; SaaS đội xe CS3 (dài hạn) là dư địa tăng thêm.
                </span>
              </span>
              <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-bold text-[#F5B82E]">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Cổng WTP: 1–2 đơn thử trả tiền</span>
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
