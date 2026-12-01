import React from 'react';
import { Ban, CheckCircle2, Clock, HeartHandshake, ShieldCheck, Truck, Users } from 'lucide-react';
import { EvidenceBadge, Eyebrow } from '../ui/Primitives';

const PHASES = [
  {
    step: '01',
    name: 'Nhận diện',
    metric: '30 tổ chức ĐN',
    detail: 'Khảo sát trực tiếp → lọc 12 xưởng CS1 (tách OrgID)',
  },
  {
    step: '02',
    name: 'Đánh giá',
    metric: '6 Demo bàn thợ',
    detail: 'Vỏ mẫu + Replay trước cổng; test tải sau khi qua 48V',
  },
  {
    step: '03',
    name: 'Mua hàng',
    metric: 'MOQ 5–10 @ 850k',
    detail: '50% cọc / 50% COD · Lô thử 990k khấu trừ vào đơn sỉ',
  },
  {
    step: '04',
    name: 'Bàn giao',
    metric: 'OTD ≥ 98%',
    detail: 'QC 100% + đồng hành 30–45p lắp pack đầu tiên',
  },
  {
    step: '05',
    name: 'Hậu mãi',
    metric: 'Zalo < 2 giờ',
    detail: 'Đổi 24–48h tại ĐN · Sửa 2–3 ngày · Lỗi ≤4–5%',
  },
];

const CR_LAYERS = [
  {
    title: 'Tự phục vụ chuẩn hóa',
    desc: 'Sơ đồ đấu dây tiếng Việt 1 trang ép plastic, video 3 phút & QR tra mã lỗi.',
  },
  {
    title: 'Đồng hành lắp pack đầu',
    desc: 'Kỹ sư ngồi cùng thợ 30–45 phút lắp bộ đầu tiên và xuất biên bản cho khách.',
  },
  {
    title: '1 Kỹ sư / 1 OrgID lặp lại',
    desc: 'Nắm rõ kích thước vỏ pin, sạc và thói quen từng xưởng tại Đà Nẵng.',
  },
  {
    title: 'Đồng sáng tạo (Co-Creation)',
    desc: 'Cùng 1–3 xưởng tiên phong hoàn thiện mẫu biên bản kiểm tra pin tiếng Việt.',
  },
];

const WARRANTY_TIERS = [
  {
    period: 'NGÀY 1 – 7',
    title: 'Đổi mới 1-đổi-1',
    sla: 'SLA 24–48h tại Đà Nẵng',
    color: '#0D9488',
    desc: 'Xử lý lỗi DOA / sản xuất ngay lập tức từ 04 bộ dự phòng đổi sẵn trong kho.',
  },
  {
    period: 'THÁNG 1 – 3',
    title: 'Sửa miễn phí tại chỗ',
    sla: '2–3 ngày làm việc',
    color: '#D97706',
    desc: 'Nhờ phủ Conformal Coating + gioăng tháo lắp để thay linh kiện lẻ, không vứt bo.',
  },
  {
    period: 'SAU THÁNG 3',
    title: 'Event Log trọn đời',
    sla: '0 đ phí thuê bao',
    color: '#111827',
    desc: 'Giữ nguyên quyền tra cứu lịch sử bảo vệ xưởng + sửa tính phí linh kiện ưu đãi.',
  },
];

export const GoToMarketSection: React.FC = () => {
  return (
    <section id="gtm" className="pitch-scene bg-[#FAF7F2] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <Eyebrow text="04 · CH & CR · NGUYỄN TRƯỜNG THỊNH · KÊNH B2B & GIỮ CHÂN" accent="coral" />
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#111827] leading-tight">
              100% B2B trực tiếp tại bàn thợ Năm 1 &amp; Bảo hành 3 tầng địa phương
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 bg-[#FEF2F2] text-[#B91C1C] border-2 border-[#111827] px-3 py-1.5 rounded-[4px] font-mono-tech text-xs font-extrabold">
            <Ban className="w-4 h-4 shrink-0" />
            <span>KHÔNG BÁN LẺ SHOPEE / LAZADA DIY</span>
          </div>
        </div>

        {/* 5-Phase Channel Funnel */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {PHASES.map((p) => (
            <div key={p.step} className="tactile-card p-4 bg-white flex flex-col justify-between gap-2">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono-tech text-[10px] font-extrabold text-slate-400">
                    PHA {p.step}
                  </span>
                  <span className="font-mono-tech text-[10px] font-bold text-[#0F766E] bg-[#E8F3EC] px-1.5 py-0.5 rounded">
                    {p.name}
                  </span>
                </div>
                <div className="font-display font-extrabold text-base text-[#111827]">
                  {p.metric}
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{p.detail}</p>
            </div>
          ))}
        </div>

        {/* Bottom 2-Column Visual: CR 4 Layers + 3-Tier Warranty */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: 4 CR Layers */}
          <div className="lg:col-span-6 tactile-card p-5 bg-white flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-extrabold text-base text-[#111827] flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-[#0D9488]" />
                  <span>4 lớp quan hệ giữ chân xưởng (Không ép SaaS)</span>
                </h3>
                <EvidenceBadge code="EST" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CR_LAYERS.map((c) => (
                  <div
                    key={c.title}
                    className="bg-[#FAF7F2] border border-slate-200 rounded-[5px] p-3 space-y-1"
                  >
                    <div className="font-display font-bold text-xs text-[#111827] flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
                      <span>{c.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#111827] text-white rounded-[5px] p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#F5B82E]" />
                <span>
                  Mục tiêu đặt lại Q3–Q4: <strong className="text-[#2DD4BF]">≥ 75%</strong> · Chi
                  phí đi lại demo: <strong>1,1 tr/tháng</strong>
                </span>
              </span>
              <span className="font-mono-tech text-[10px] text-[#F5B82E]">CAC ≈ 4,4 tr/OrgID</span>
            </div>
          </div>

          {/* Right: 3-Tier Local Warranty & Logistics Advantage */}
          <div className="lg:col-span-6 tactile-card p-5 bg-white flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-extrabold text-base text-[#111827] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#E85D3F]" />
                  <span>Bảo hành 3 tầng &amp; Phân định lỗi bằng Event Log</span>
                </h3>
                <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-bold text-[#0F766E]">
                  <Clock className="w-3 h-3" />
                  <span>QUỸ 35K/BỘ</span>
                </span>
              </div>

              <div className="space-y-2.5">
                {WARRANTY_TIERS.map((w) => (
                  <div
                    key={w.period}
                    className="flex items-start gap-3 bg-[#FAF7F2] border-2 border-[#111827] rounded-[5px] p-3"
                  >
                    <span
                      className="font-mono-tech text-[10px] font-extrabold text-white px-2 py-1 rounded shrink-0"
                      style={{ backgroundColor: w.color }}
                    >
                      {w.period}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <span className="font-display font-extrabold text-sm text-[#111827]">
                          {w.title}
                        </span>
                        <span className="font-mono-tech text-[10px] font-bold text-[#0F766E]">
                          {w.sla}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">{w.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#E8F3EC] border border-[#0D9488]/50 rounded-[5px] p-3 flex items-center gap-2.5 text-xs text-slate-800">
              <Truck className="w-4 h-4 text-[#0F766E] shrink-0" />
              <span>
                <strong>Lợi thế vận chuyển Y2+ Miền Trung:</strong> Chỉ gửi mạch trần (~185g,{' '}
                <strong>không gửi cell pin</strong>) → miễn quy định hàng nguy hiểm Class 9 / UN
                38.3.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
