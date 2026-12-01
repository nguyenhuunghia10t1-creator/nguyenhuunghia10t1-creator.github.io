import React from 'react';
import {
  CheckCircle2,
  Compass,
  Cpu,
  Factory,
  Handshake,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { Eyebrow } from '../ui/Primitives';

const KP_GROUPS = [
  {
    code: 'KP1',
    tag: 'COMPONENT SUPPLIERS',
    name: 'Espressif Systems · Texas Instruments',
    sub: 'LCSC · DigiKey · Mouser',
    detail:
      'ESP32-S3, BQ76952 và kênh mua linh kiện; ưu tiên đúng mã, nguồn gốc và phương án thay thế.',
    icon: Cpu,
  },
  {
    code: 'KP2',
    tag: 'PCB / SMT MANUFACTURING',
    name: 'TRUNG NAM EMS',
    sub: 'Đà Nẵng · PCB Assembly · SMT · Box Build',
    detail:
      'Đối tác gia công mục tiêu. Cần xác nhận MOQ, khả năng PCB đồng 2oz, báo giá và điều kiện sản xuất.',
    icon: Factory,
  },
  {
    code: 'KP3',
    tag: 'TECHNICAL VALIDATION',
    name: 'DUT · QUATEST 2',
    sub: 'Khoa Điện / FAST · Đo kiểm độc lập',
    detail:
      'Tham vấn chuyên môn, tiếp cận thiết bị khi được phép và đo kiểm theo phạm vi dịch vụ phù hợp.',
    icon: ShieldCheck,
  },
  {
    code: 'KP4',
    tag: 'PILOT WORKSHOPS',
    name: 'Minh Hồng · AIMOS · HD Việt',
    sub: 'Xưởng pin tiềm năng tại Đà Nẵng',
    detail:
      'Khảo sát quy trình, nhận phản hồi và xem xét pilot; chỉ thử nghiệm pin thật sau cổng an toàn.',
    icon: Wrench,
  },
  {
    code: 'KP5',
    tag: 'COOPETITION · CHANNEL / TECHNICAL',
    name: 'HP ASIA',
    sub: 'Đà Nẵng · dịch vụ pin & xe điện',
    detail:
      'Mục tiêu kết nối khách hàng, phối hợp dịch vụ và phản hồi kỹ thuật. Có kinh doanh BMS nên cần giới hạn IP và phạm vi hợp tác.',
    icon: Handshake,
  },
  {
    code: 'KP6',
    tag: 'STARTUP ECOSYSTEM',
    name: 'DNIC · DNES · SURF',
    sub: 'Cố vấn · Ươm tạo · Kết nối',
    detail:
      'Tiếp cận chương trình hỗ trợ, đầu mối doanh nghiệp, tư vấn SHTT và dịch vụ logistics.',
    icon: Compass,
  },
];

export const PartnershipsSection: React.FC = () => {
  return (
    <section id="kp" className="pitch-scene bg-[#E8F3EC] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl space-y-1.5">
            <Eyebrow text="KHỐI 8 · KEY PARTNERSHIPS · NGUYỄN HỮU NGHĨA" accent="teal" />
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#111827] leading-tight">
              8. Key Partnerships —{' '}
              <span className="amber-highlight">Hợp tác đúng khâu</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              Hợp tác đúng khâu – giữ năng lực cốt lõi trong nhóm
            </p>
          </div>
        </div>

        {/* Make vs Buy Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#111827] text-white border-2 border-[#111827] rounded-[8px] shadow-[4px_4px_0px_#0D9488] p-4 sm:p-5 flex items-start gap-3.5">
            <span className="w-9 h-9 rounded-full bg-[#0D9488]/25 border border-[#2DD4BF]/50 flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4 text-[#2DD4BF]" />
            </span>
            <div className="space-y-1">
              <div className="font-mono-tech text-xs font-extrabold text-[#2DD4BF] tracking-wider uppercase">
                MAKE · GIỮ NỘI BỘ
              </div>
              <p className="text-sm text-slate-100 font-medium leading-relaxed">
                Thiết kế mạch · Firmware · AI SOC/SOH · App/Event Log · dữ liệu · QC cuối
              </p>
            </div>
          </div>

          <div className="bg-white text-[#111827] border-2 border-[#111827] rounded-[8px] shadow-[4px_4px_0px_#0D9488] p-4 sm:p-5 flex items-start gap-3.5">
            <span className="w-9 h-9 rounded-full bg-[#E8F3EC] border border-[#0D9488]/50 flex items-center justify-center shrink-0 mt-0.5">
              <CheckCircle2 className="w-4 h-4 text-[#0F766E]" />
            </span>
            <div className="space-y-1">
              <div className="font-mono-tech text-xs font-extrabold text-[#0F766E] tracking-wider uppercase">
                BUY · HỢP TÁC / THUÊ NGOÀI
              </div>
              <p className="text-sm text-slate-700 font-medium leading-relaxed">
                Linh kiện · PCB/SMT · gia công · đo kiểm · dịch vụ chuyên môn
              </p>
            </div>
          </div>
        </div>

        {/* 6 Partner Cards (KP1 - KP6) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {KP_GROUPS.map((kp) => {
            const Icon = kp.icon;
            return (
              <div
                key={kp.code}
                className="tactile-card tactile-card-hover p-5 flex flex-col justify-between gap-3.5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono-tech text-xs font-extrabold bg-[#F5B82E] text-[#111827] border-2 border-[#111827] px-2 py-0.5 rounded-[4px] shrink-0">
                        {kp.code}
                      </span>
                      <span className="font-mono-tech text-[10px] font-bold text-slate-500 uppercase tracking-wider truncate">
                        {kp.tag}
                      </span>
                    </div>
                    <span className="w-8 h-8 rounded-[5px] bg-[#FAF7F2] border border-slate-300 flex items-center justify-center shrink-0 text-[#0F766E]">
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display font-extrabold text-base sm:text-lg text-[#111827] leading-snug">
                      {kp.name}
                    </h3>
                    <div className="font-semibold text-xs sm:text-[13px] text-[#0F766E]">
                      {kp.sub}
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-[13.5px] text-slate-700 leading-relaxed pt-2.5 border-t border-dashed border-slate-200">
                  {kp.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
