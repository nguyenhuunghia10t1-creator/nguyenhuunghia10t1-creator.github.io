import React from 'react';
import { AlertOctagon, Flame, ShieldAlert, TrendingUp, Wrench } from 'lucide-react';
import { EvidenceBadge, Eyebrow } from '../ui/Primitives';

const PAINS = [
  {
    icon: Wrench,
    accent: '#F5B82E',
    tag: 'VẬN HÀNH BÀN THỢ',
    stat: '15–30 phút / pack',
    title: 'App EN/CN rối rắm, dễ đấu ngược cực',
    desc: 'Thợ phải tra tham số thủ công cho từng cấu hình 13S–16S, dễ nhầm dây cân bằng và không có hỗ trợ kỹ thuật địa phương.',
    badge: 'H',
  },
  {
    icon: Flame,
    accent: '#2DD4BF',
    tag: 'TRẢI NGHIỆM CHỦ XE',
    stat: '“Pin ảo” sụt áp đột ngột',
    title: 'Báo % pin sai lệch, không rõ độ chai SOH',
    desc: 'BMS giá rẻ chỉ đo áp thô, khiến khách đi nửa đường báo tụt pin và quay lại khiếu nại xưởng đóng pin kém chất lượng.',
    badge: 'H',
  },
  {
    icon: ShieldAlert,
    accent: '#E85D3F',
    tag: 'RỦI RO BẢO HÀNH',
    stat: '1,5 – 3,0 triệu / ca',
    title: 'Đền bù oan vì thiếu Nhật ký đen (Event Log)',
    desc: 'Không có dữ liệu lịch sử quá dòng, quá nhiệt hay sạc sai để phân định lỗi xưởng hay lỗi người dùng — chỉ 1–2 ca là bay lãi cả tháng.',
    badge: 'H',
  },
];

export const PainSpineSection: React.FC = () => {
  return (
    <section id="spine" className="pitch-scene bg-[#111827] text-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header + Macro EV Wave */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <Eyebrow text="BỐI CẢNH 2025–2026 · VÌ SAO BÂY GIỜ?" dark accent="teal" />
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white leading-tight">
              Xe máy điện bùng nổ, nhưng xưởng đóng pin vẫn đang{' '}
              <span className="text-[#F5B82E]">chịu rủi ro bảo hành mù mờ</span>.
            </h2>
          </div>

          {/* Macro Proof Bar */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="bg-slate-800/80 border-2 border-slate-700 rounded-[6px] p-3.5">
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono-tech text-[10px] text-slate-400 uppercase">
                  VN 2025 (IEA)
                </span>
                <EvidenceBadge code="E1" dark />
              </div>
              <div className="font-display font-extrabold text-2xl text-[#2DD4BF]">~735.000</div>
              <div className="text-xs text-slate-300">xe 2W điện · #1 Đông Nam Á</div>
            </div>

            <div className="bg-slate-800/80 border-2 border-slate-700 rounded-[6px] p-3.5">
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono-tech text-[10px] text-slate-400 uppercase">
                  9 THÁNG 2026
                </span>
                <EvidenceBadge code="E1" dark />
              </div>
              <div className="font-display font-extrabold text-2xl text-[#F5B82E]">973.247</div>
              <div className="text-xs text-slate-300 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-[#2DD4BF]" />
                <span>+90,5% YoY · 32,2% thị phần</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Crisp Pain Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PAINS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="bg-slate-900/90 border-2 border-slate-700 hover:border-slate-500 rounded-[6px] p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className="w-10 h-10 rounded-[5px] flex items-center justify-center border border-white/15"
                      style={{ backgroundColor: `${p.accent}20`, color: p.accent }}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono-tech text-[10px] font-bold text-slate-400">
                        {p.tag}
                      </span>
                      <EvidenceBadge code={p.badge} dark />
                    </div>
                  </div>

                  <div
                    className="font-mono-tech text-sm font-extrabold tracking-tight"
                    style={{ color: p.accent }}
                  >
                    {p.stat}
                  </div>

                  <h3 className="font-display font-extrabold text-lg text-white leading-snug">
                    {p.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sharp Strategic Positioning Callout */}
        <div className="bg-slate-800/70 border-2 border-[#E85D3F]/60 rounded-[6px] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <AlertOctagon className="w-5 h-5 text-[#E85D3F] shrink-0 mt-0.5" />
            <p className="text-sm text-slate-200">
              <strong>Khoảng trống thị trường:</strong> Mạch rẻ 327k–420k thiếu hỗ trợ tại chỗ &amp;
              quy trình xưởng; mạch thông minh hãng lớn gần <strong>1 triệu</strong> nhưng vẫn phải
              gửi bảo hành xa. Đó là nơi <strong>SmartBMS Core 48V–40A</strong> bước vào.
            </p>
          </div>
          <span className="font-mono-tech text-[11px] font-bold text-[#F5B82E] shrink-0">
            → PHÂN KHÚC CS1
          </span>
        </div>
      </div>
    </section>
  );
};
