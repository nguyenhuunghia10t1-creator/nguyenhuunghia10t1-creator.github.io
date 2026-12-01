import React from 'react';
import {
  AlertCircle,
  BookOpen,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { Eyebrow } from '../ui/Primitives';

const CR_PILLARS = [
  {
    num: '01',
    title: '1. Hỗ trợ cá nhân (Personal)',
    desc: 'Kỹ sư đồng hành 30–45p lắp pack đầu tiên & kiểm tra giắc.',
    icon: Wrench,
    accent: '#0D9488',
    accentSoft: '#CCFBF1',
    accentText: '#0F766E',
  },
  {
    num: '02',
    title: '2. Đầu mối riêng (Dedicated)',
    desc: '01 đầu mối / OrgID lặp lại · Nhắc lô theo nhịp 2–4 tuần.',
    icon: UserCheck,
    accent: '#111827',
    accentSoft: '#E2E8F0',
    accentText: '#111827',
  },
  {
    num: '03',
    title: '3. Đồng sáng tạo (Co-creation)',
    desc: 'Cùng 1–3 xưởng tiên phong hoàn thiện App & biên bản pin.',
    icon: Sparkles,
    accent: '#D97706',
    accentSoft: '#FEF3C7',
    accentText: '#B45309',
  },
  {
    num: '04',
    title: '4. Tự phục vụ (Self-service)',
    desc: 'Sơ đồ 1 trang ép plastic + video 3 phút + QR tra mã lỗi.',
    icon: BookOpen,
    accent: '#E85D3F',
    accentSoft: '#FFEDD5',
    accentText: '#C2410C',
  },
];

const WARRANTY_TIERS = [
  {
    period: 'NGÀY 1–7',
    title: 'Đổi mới 1-đổi-1 (24–48h tại ĐN)',
    desc: 'Lỗi DOA / sản xuất khi lắp đặt từ 04 bộ dự phòng sẵn tại kho.',
    pillBg: '#0D9488',
    pillText: '#FFFFFF',
    cardBg: '#FFFFFF',
  },
  {
    period: 'NGÀY 8 – THÁNG 3',
    title: 'Sửa miễn phí tại lab ĐN (2–3 ngày LV từ lúc nhận mạch)',
    desc: 'Phủ Conformal Coating tháo sửa được · Tỉnh xa cộng 2–4 ngày gửi.',
    pillBg: '#F5B82E',
    pillText: '#111827',
    cardBg: '#FFFDF7',
  },
  {
    period: 'SAU THÁNG 3',
    title: 'Event Log miễn phí & Sửa linh kiện ưu đãi',
    desc: 'Đọc flash BLE + lưu Cloud 24T/PDF · Phân định 3 bước (Đ.11 Luật GDĐT).',
    pillBg: '#111827',
    pillText: '#2DD4BF',
    cardBg: '#FAF7F2',
  },
];

const NOTES = [
  'Zalo <2h (giờ LV)',
  'Tách công mở pack',
  'Quỹ 35k/bộ (cấm nới BH 12T)',
  'Tải thực thi 19–35h/tháng',
];

export const CustomerRelationshipsSection: React.FC = () => {
  return (
    <section id="cr" className="pitch-scene bg-[#E8F3EC] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <Eyebrow text="KHỐI 4 · CUSTOMER RELATIONSHIPS · NGUYỄN TRƯỜNG THỊNH" accent="coral" />
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#111827] leading-tight">
              Quan hệ Khách hàng &amp;{' '}
              <span className="amber-highlight">Bảo hành 3 tầng tại Đà Nẵng</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-extrabold bg-[#111827] text-white border-2 border-[#111827] px-3.5 py-1.5 rounded-[5px] shadow-[3px_3px_0px_#E85D3F]">
            <HeartHandshake className="w-4 h-4 text-[#2DD4BF]" />
            <span>4 LỚP QUAN HỆ · PHÂN ĐỊNH 3 BƯỚC</span>
          </div>
        </div>

        {/* Main 12-Col Tactile Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT: 4 CR Pillars (2x2 Bento) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CR_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="relative tactile-card tactile-card-hover p-5 flex flex-col justify-between gap-3 overflow-hidden"
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-1.5"
                    style={{ backgroundColor: item.accent }}
                  />
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="w-10 h-10 rounded-[6px] border-2 border-[#111827] flex items-center justify-center shadow-[2px_2px_0px_#111827]"
                        style={{ backgroundColor: item.accentSoft, color: item.accentText }}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-mono-tech text-xs font-extrabold text-slate-400">
                        CR{item.num}
                      </span>
                    </div>

                    <h3 className="font-display font-extrabold text-base text-[#111827] leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed pt-2 border-t border-dashed border-slate-200">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* RIGHT: 3-Tier Warranty Timeline Card */}
          <div className="lg:col-span-6 tactile-card-teal bg-[#FAF7F2] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center gap-2.5 pb-2 border-b-2 border-dashed border-slate-300">
              <span className="w-8 h-8 rounded-[5px] bg-[#111827] text-[#F5B82E] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <h3 className="font-display font-extrabold text-sm sm:text-base text-[#111827] uppercase tracking-wide">
                Bảo hành 3 tầng tại Đà Nẵng &amp; Phân định 3 bước
              </h3>
            </div>

            <div className="space-y-3.5 flex-1 flex flex-col justify-center">
              {WARRANTY_TIERS.map((tier) => (
                <div
                  key={tier.period}
                  style={{ backgroundColor: tier.cardBg }}
                  className="border-2 border-[#111827] rounded-[6px] p-4 shadow-[3px_3px_0px_#111827] space-y-2"
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className="font-mono-tech text-[11px] font-extrabold px-2.5 py-1 rounded-[4px] border border-[#111827] shrink-0"
                      style={{ backgroundColor: tier.pillBg, color: tier.pillText }}
                    >
                      {tier.period}
                    </span>
                    <div className="font-display font-extrabold text-sm sm:text-[15px] text-[#111827] leading-snug">
                      {tier.title}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{tier.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Lưu ý Tactile Strip */}
        <div className="bg-[#111827] text-white border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#F5B82E] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-extrabold text-[#F5B82E] uppercase shrink-0">
            <AlertCircle className="w-4 h-4" />
            <span>Lưu ý:</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 flex-1 justify-start lg:justify-end">
            {NOTES.map((note) => (
              <span
                key={note}
                className="font-mono-tech text-xs font-bold bg-slate-800 text-slate-100 border border-slate-600 px-3 py-1.5 rounded-[4px]"
              >
                {note}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
