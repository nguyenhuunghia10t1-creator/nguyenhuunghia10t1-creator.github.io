import React from 'react';
import { AlertTriangle, CheckCircle2, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Eyebrow } from '../ui/Primitives';

const CR_LAYERS = [
  {
    num: '01',
    title: 'Hỗ trợ cá nhân',
    en: 'Personal Assistance',
    desc: 'Kỹ sư ngồi cùng thợ 30–45p lắp pack đầu tiên, kiểm tra giắc chống cắm ngược & xuất mẫu Event Log.',
  },
  {
    num: '02',
    title: 'Đầu mối chuyên trách',
    en: 'Dedicated OrgID',
    desc: '01 đầu mối phụ trách từng OrgID lặp lại (Zalo riêng), lưu hồ sơ cell/hộc pin & nhắc lô theo Sell-through (2–4 tuần/lần).',
  },
  {
    num: '03',
    title: 'Đồng sáng tạo',
    en: 'Co-creation',
    desc: 'Cùng 1–3 xưởng tiên phong tinh chỉnh từ vựng tiếng Việt trên App, mẫu biên bản pin & ngưỡng cảnh báo nhiệt miền Trung.',
  },
  {
    num: '04',
    title: 'Tự phục vụ chuẩn hóa',
    en: 'Self-service',
    desc: 'Sơ đồ đấu dây 1 trang ép plastic, video 3 phút & QR tra mã lỗi → giảm 60–70% cuộc gọi lặp.',
  },
];

const WARRANTY_TIERS = [
  {
    period: 'NGÀY 1 – 7',
    title: 'Đổi mới 1-đổi-1',
    sla: 'SLA 24–48h tại ĐN',
    badgeBg: '#0D9488',
    cardBg: '#F0FDFA',
    desc: 'Lỗi DOA / sản xuất khi lắp đặt từ 04 bộ dự phòng kho (lô 50 bộ đầu).',
  },
  {
    period: 'NGÀY 8 – HẾT THÁNG 3',
    title: 'Sửa miễn phí tại lab ĐN',
    sla: '2–3 ngày LV (từ lúc nhận mạch)',
    badgeBg: '#D97706',
    cardBg: '#FFFBEB',
    desc: 'Nhờ phủ Conformal Coating + gioăng tháo sửa linh kiện lẻ (~150k/ca), không vứt bo; xưởng mở/hàn pack theo thỏa thuận; tỉnh xa cộng riêng +2–4 ngày ship.',
  },
  {
    period: 'SAU THÁNG 3',
    title: 'Event Log không phí thuê bao',
    sla: '0 đ SaaS',
    badgeBg: '#0F172A',
    cardBg: '#F8FAFC',
    desc: 'Đọc offline flash trên mạch qua BLE + lưu Cloud 24 tháng & xuất PDF/CSV + sửa tính phí linh kiện ưu đãi (~80–180k/ca) tại Đà Nẵng.',
  },
];

export const CustomerRelationshipsSection: React.FC = () => {
  return (
    <section id="cr" className="pitch-scene bg-[#F4F2EA] py-14 sm:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Row: Eyebrow + Badges */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-3xl space-y-1.5">
            <Eyebrow text="KHỐI 4 · QUAN HỆ KHÁCH HÀNG (CUSTOMER RELATIONSHIPS) · NGUYỄN TRƯỜNG THỊNH" accent="coral" />
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#1B365D] leading-tight">
              4 Lớp quan hệ giữ chân xưởng &amp; Bảo hành 3 tầng địa phương
            </h2>
            <p className="text-sm sm:text-base text-[#475569] font-medium">
              Chuẩn hóa theo khung Osterwalder &amp; Pigneur — Minh bạch ranh giới bảo hành và tải
              giờ công thực thi
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="bg-[#0F172A] text-white border-2 border-[#0F172A] px-2.5 py-1 rounded-[6px] font-mono-tech text-[11px] font-extrabold">
              KHÔNG ÉP SAAS
            </span>
            <span className="bg-[#F0FDFA] text-[#0F766E] border-2 border-[#0F172A] px-2.5 py-1 rounded-[6px] font-mono-tech text-[11px] font-extrabold">
              QUỸ BH 35K/BỘ
            </span>
            <span className="bg-[#FFFBEB] text-[#D97706] border-2 border-[#0F172A] px-2.5 py-1 rounded-[6px] font-mono-tech text-[11px] font-extrabold">
              [EST]
            </span>
          </div>
        </div>

        {/* 2 Equal Columns (50% / 50%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* LEFT COLUMN: 2x2 CR Layers + Dark OrgID/Workload Bar */}
          <div className="lg:col-span-6 bg-white border-2 border-[#0F172A] rounded-[12px] p-5 shadow-[3px_3px_0px_#0F172A] flex flex-col justify-between gap-4">
            <div className="space-y-3.5">
              <h3 className="font-display font-extrabold text-base sm:text-lg text-[#1B365D] flex items-center gap-2">
                <HeartHandshake className="w-5 h-5 text-[#0D9488]" />
                <span>4 Lớp quan hệ khách hàng</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CR_LAYERS.map((layer) => (
                  <div
                    key={layer.num}
                    className="bg-[#FBFBF7] border-2 border-[#0F172A] rounded-[10px] p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono-tech text-[11px] font-extrabold text-[#0D9488]">
                        {layer.num} · {layer.en}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" />
                    </div>
                    <div className="font-display font-extrabold text-[15px] text-[#0F172A] leading-snug">
                      {layer.title}
                    </div>
                    <p className="text-[13px] text-[#334155] leading-snug">{layer.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Dark Bottom Bar: OrgID States & Realistic Workload */}
            <div className="bg-[#0F172A] text-white rounded-[10px] p-3.5 space-y-1.5 text-[12.5px] leading-snug">
              <div className="text-[#2DD4BF] font-mono-tech text-[11px] font-extrabold uppercase">
                QUẢN TRỊ ORGID &amp; TẢI GIỜ CÔNG THỰC THI
              </div>
              <p className="text-slate-100">
                <strong>3 trạng thái OrgID:</strong> Pilot/Sell-in (<code>&lt;70%</code>) →{' '}
                <strong className="text-[#F5B82E]">Active Repeat</strong> (<code>≥70%</code> &amp;
                PO2, mục tiêu <code>≥75%</code>) → Inactive (<code>&gt;6 tuần</code>).
              </p>
              <p className="text-slate-300">
                <strong>Giờ thực thi (tính lô BH gối đầu 3T):</strong> Q4 ={' '}
                <strong className="text-white">18,9–21,3h/th</strong> · Y4 ={' '}
                <strong className="text-white">30,5–34,9h/th</strong> (tách lịch trực{' '}
                <code>&lt;2h</code> giờ LV).
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: 3-Tier Warranty + Legal/Boundary Warning */}
          <div className="lg:col-span-6 bg-white border-2 border-[#0F172A] rounded-[12px] p-5 shadow-[3px_3px_0px_#0D9488] flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <h3 className="font-display font-extrabold text-base sm:text-lg text-[#1B365D] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#D97706]" />
                <span>Bảo hành 3 tầng &amp; Phân định lỗi 3 bước</span>
              </h3>

              <div className="space-y-2.5">
                {WARRANTY_TIERS.map((tier) => (
                  <div
                    key={tier.period}
                    style={{ backgroundColor: tier.cardBg }}
                    className="border-2 border-[#0F172A] rounded-[10px] p-3.5 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className="font-mono-tech text-[11px] font-extrabold text-white px-2 py-0.5 rounded"
                          style={{ backgroundColor: tier.badgeBg }}
                        >
                          {tier.period}
                        </span>
                        <span className="font-display font-extrabold text-[15px] text-[#0F172A]">
                          {tier.title}
                        </span>
                      </div>
                      <span className="font-mono-tech text-[11px] font-extrabold text-[#1B365D]">
                        {tier.sla}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#334155] leading-snug">{tier.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Legal & Boundary Warning Box */}
            <div className="bg-[#FFFBEB] border-2 border-[#D97706] rounded-[10px] p-3.5 flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
              <div className="text-[12.5px] text-[#0F172A] leading-snug space-y-1">
                <div>
                  <strong className="text-[#B45309]">Minh bạch ranh giới &amp; Pháp lý:</strong>{' '}
                  Công bố rõ khoảng hụt BH miễn phí Tháng 4–12 (quỹ <strong>35k</strong> ở mức căng{' '}
                  <code>4% DOA + 8% sửa = 33,4k</code> chỉ dư <strong>1,6k/bộ</strong> →{' '}
                  <strong className="text-[#DC2626]">cấm nới BH 12T</strong>).
                </div>
                <div>
                  Phân định 3 bước theo <strong>Điều 11 Luật GDĐT 20/2023/QH15</strong>: ghi{' '}
                  <em>“Chưa đủ căn cứ”</em> nếu mất log khi cháy &amp; tách đổi mạch khỏi bồi thường
                  thiệt hại ngoài bo.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Footer */}
        <div className="pt-2 border-t border-dashed border-slate-400/60 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#475569]">
          <span className="font-semibold text-[#0F172A]">
            Nguyễn Trường Thịnh · MSSV 123220126 · 22PFIEV2
          </span>
          <span>
            <strong>Nguồn:</strong> Nhóm 1 (2026) tổng hợp từ Khối 2, Khối 4 &amp; Khối 9; Luật
            GDĐT 20/2023/QH15 (Điều 11); chờ kiểm chứng 0/12 [E3].
          </span>
        </div>
      </div>
    </section>
  );
};
