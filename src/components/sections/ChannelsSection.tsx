import React from 'react';
import { ArrowRight, Ban, Package, TrendingUp, Wallet } from 'lucide-react';
import { EvidenceBadge, Eyebrow } from '../ui/Primitives';

const CH_PHASES = [
  {
    step: 'PHA 01',
    name: 'Nhận diện',
    metric: '30 tổ chức ĐN',
    desc: 'Quét thực địa từ 19 OrgID [E2] → lọc 12 xưởng CS1 pack 5,5–9,0 tr (tách OrgID / SiteID).',
  },
  {
    step: 'PHA 02',
    name: 'Đánh giá',
    metric: '6 Demo bàn thợ',
    desc: 'Vỏ mẫu + Replay khi 48V chưa nghiệm thu; cấm kẹp pack thật trước cổng hardware_validated = true.',
  },
  {
    step: 'PHA 03',
    name: 'Mua hàng',
    metric: 'MOQ 5–10 @ 850k',
    desc: 'Bước đệm lô mẫu 990k (1–4 bộ, trừ chênh lệch vào đơn sỉ) → 50% cọc PO / 50% khi bàn giao.',
  },
  {
    step: 'PHA 04',
    name: 'Bàn giao',
    metric: 'OTD ≥ 98%',
    desc: 'Test tải giả QC 100% (~30p/bộ) + kỹ sư đồng hành 30–45p lắp pack đầu tiên.',
  },
  {
    step: 'PHA 05',
    name: 'Hậu mãi',
    metric: 'Zalo < 2h (giờ LV)',
    desc: 'Đổi 24–48h tại ĐN · Sửa 2–3 ngày LV · Trần quỹ BH ≤ 35k/bộ (≤ 4% DOA).',
  },
];

const CHANNEL_ROADMAP = [
  {
    period: 'Năm 1 · ĐN lõi',
    units: '240 bộ',
    rev: '204 tr',
    mix: '100% Direct B2B',
    pct: 36,
    color: '#0D9488',
    note: '1→3 Anchor CS1-A · Q4 hòa vốn 30 bộ/th (nếu chỉ chốt CS1-B 4 bộ/th cần 8 xưởng).',
  },
  {
    period: 'Năm 2 · ĐN mới',
    units: '420 bộ',
    rev: '357 tr',
    mix: '100% Direct B2B',
    pct: 64,
    color: '#0F766E',
    note: '4 OrgID · KP5 giới thiệu tự nguyện 0% hoa hồng (cơ sở không phụ thuộc lead miễn phí).',
  },
  {
    period: 'Năm 3–4 · Miền Trung',
    units: '540 → 660 bộ',
    rev: '459 → 561 tr',
    mix: '70–80% Direct + 20–30% Đối tác',
    pct: 100,
    color: '#1B365D',
    note: '6→8 OrgID (<7% tệp 120 CS1) · Nhạy chiết khấu 5–8%: CM gộp 259,6k–271,5k, Q₀₂ tăng 38→39–41 bộ/th.',
  },
];

export const ChannelsSection: React.FC = () => {
  return (
    <section id="ch" className="pitch-scene bg-[#FBFBF7] py-14 sm:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Row: Eyebrow + Hard Badges */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-3xl space-y-1.5">
            <Eyebrow text="KHỐI 3 · KÊNH PHÂN PHỐI (CHANNELS) · NGUYỄN TRƯỜNG THỊNH" accent="teal" />
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1B365D] leading-tight">
              100% B2B trực tiếp tại Đà Nẵng (Y1–Y2) → Mở rộng Miền Trung (Y3–Y4)
            </h2>
            <p className="text-sm sm:text-base text-[#475569] font-medium">
              Tiếp cận tận bàn thợ theo mã <code>OrgID</code> — Kiểm soát an toàn 48V trước khi mở
              kênh đối tác
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 bg-[#FEF2F2] text-[#DC2626] border-2 border-[#DC2626] px-2.5 py-1.5 rounded-[6px] font-mono-tech text-[11px] font-extrabold shadow-[2px_2px_0px_#0F172A]">
              <Ban className="w-3.5 h-3.5 shrink-0" />
              <span>KHÔNG BÁN LẺ SHOPEE / LAZADA DIY</span>
            </span>
            <span className="inline-flex items-center gap-1 bg-[#FFFBEB] text-[#D97706] border-2 border-[#0F172A] px-2.5 py-1.5 rounded-[6px] font-mono-tech text-[11px] font-extrabold shadow-[2px_2px_0px_#0F172A]">
              [EST · 0/12 E3]
            </span>
          </div>
        </div>

        {/* Upper Band: 5 Horizontal B2B Phase Cards with -> connectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {CH_PHASES.map((p, idx) => (
            <div
              key={p.step}
              className="relative bg-white border-2 border-[#0F172A] rounded-[12px] p-4 shadow-[3px_3px_0px_#0F172A] flex flex-col justify-between gap-2"
            >
              {idx < CH_PHASES.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-[#0D9488] text-white border-2 border-[#0F172A] items-center justify-center"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              )}

              <div className="space-y-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono-tech text-[11px] font-extrabold text-[#0D9488] bg-[#F0FDFA] border border-[#0D9488]/40 px-2 py-0.5 rounded">
                    {p.step}
                  </span>
                  <span className="font-display font-bold text-xs text-[#475569]">{p.name}</span>
                </div>
                <div className="font-display font-extrabold text-base text-[#0F172A] leading-snug pt-0.5">
                  {p.metric}
                </div>
              </div>
              <p className="text-[13px] text-[#334155] leading-snug">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Lower Band: 55% / 45% Split (7 cols / 5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Card (55%): 4-Year Channel Roadmap + Mini Bars */}
          <div className="lg:col-span-7 bg-white border-2 border-[#0F172A] rounded-[12px] p-5 shadow-[3px_3px_0px_#0F172A] flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-extrabold text-base sm:text-lg text-[#1B365D] flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#0D9488]" />
                <span>Lộ trình kênh 4 năm &amp; Phễu có điều kiện</span>
              </h3>
              <EvidenceBadge code="EST" />
            </div>

            <div className="space-y-3.5">
              {CHANNEL_ROADMAP.map((row) => (
                <div
                  key={row.period}
                  className="bg-[#FBFBF7] border border-slate-200 rounded-[8px] p-3 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display font-extrabold text-sm text-[#0F172A]">
                      {row.period}: <span className="text-[#0D9488]">{row.units}</span>{' '}
                      <span className="font-mono-tech text-xs text-[#475569]">({row.rev})</span>
                    </span>
                    <span className="font-mono-tech text-[11px] font-extrabold px-2 py-0.5 rounded bg-[#F0FDFA] text-[#0F766E] border border-[#0D9488]/40">
                      {row.mix}
                    </span>
                  </div>

                  {/* Mini Progress Bar */}
                  <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                    />
                  </div>

                  <p className="text-[13px] text-[#475569] leading-snug">{row.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Card (45%): Channel Economics, CAC & Logistics Advantage */}
          <div className="lg:col-span-5 bg-white border-2 border-[#0F172A] rounded-[12px] p-5 shadow-[3px_3px_0px_#0D9488] flex flex-col justify-between gap-3.5">
            <h3 className="font-display font-extrabold text-base sm:text-lg text-[#1B365D] flex items-center gap-2">
              <Wallet className="w-5 h-5 text-[#D97706]" />
              <span>Kinh tế kênh, CAC &amp; Lợi thế vận chuyển</span>
            </h3>

            <div className="space-y-3 flex-1">
              <div className="bg-[#F0FDFA] border border-[#0D9488]/50 rounded-[8px] p-3 space-y-1">
                <div className="font-mono-tech text-[11px] font-extrabold text-[#0F766E] uppercase">
                  KỶ LUẬT MÃ HÓA CHỐNG ĐẾM TRÙNG
                </div>
                <p className="text-[13.5px] text-[#0F172A] leading-snug">
                  Tách <code>OrgID</code> (đơn vị duyệt chi) ≠ <code>SiteID</code> (điểm lắp đặt) và
                  tách <code>LeadSource</code> ≠ <code>ClosingChannel</code>.
                </p>
              </div>

              <div className="bg-[#FFFBEB] border border-[#D97706]/50 rounded-[8px] p-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] font-extrabold text-[#B45309] uppercase">
                    CHI PHÍ &amp; CAC NĂM 1 (3 ORGID MỚI)
                  </span>
                  <span className="font-mono-tech text-[11px] font-extrabold text-[#0F172A]">
                    12T CM/CAC: 4,5×–6,8×
                  </span>
                </div>
                <p className="text-[13.5px] text-[#0F172A] leading-snug">
                  Đi lại/demo <strong>1,1 tr/th</strong> + phụ cấp B2B <strong>1,8 tr/th</strong> →{' '}
                  <strong>CAC = 4,40 tr</strong> (quỹ field) | <strong>6,68 tr</strong> (nạp 50%
                  phụ cấp B2B) · <strong>Payback 1,8–2,7 tháng</strong> (<code>CM = 280k/bộ</code>).
                </p>
              </div>

              <div className="bg-[#FBFBF7] border border-slate-300 rounded-[8px] p-3 flex items-start gap-2.5">
                <Package className="w-4 h-4 text-[#1B365D] shrink-0 mt-0.5" />
                <p className="text-[13.5px] text-[#0F172A] leading-snug">
                  <strong>Vận chuyển Y2 (ĐN mới) &amp; Y3+ (Miền Trung):</strong> Chỉ gửi{' '}
                  <strong>hộp mạch rời (~185g, thân mạch ~135g, không kèm cell)</strong> — miễn
                  Class 9 / UN 38.3; tỉnh xa cộng tách biệt <strong>+2–4 ngày</strong> ship.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Footer */}
        <div className="pt-2 border-t border-dashed border-slate-300 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#475569]">
          <span className="font-semibold text-[#0F172A]">
            Nguyễn Trường Thịnh · MSSV 123220126 · 22PFIEV2
          </span>
          <span>
            <strong>Nguồn:</strong> Nhóm 1 (2026) tổng hợp từ Hồ sơ CS v3.0, Khối 3 &amp; Khối 9;
            toàn bộ chỉ tiêu [EST] chờ kiểm chứng 0/12 [E3].
          </span>
        </div>
      </div>
    </section>
  );
};
