import React from 'react';
import { CheckCircle2, Handshake, ShieldCheck } from 'lucide-react';
import { EvidenceBadge, Eyebrow } from '../ui/Primitives';

const KP_GROUPS = [
  {
    code: 'KP1',
    name: 'Bán dẫn & Vỏ nhôm ĐN',
    tag: 'BUYER–SUPPLIER',
    detail:
      'Dual-source LCSC/TI (ESP32-S3, BQ76952) + nhôm đùn A6063-T5 Liên Chiểu (~55k, tiết kiệm 100–180k vs CNC nguyên khối).',
  },
  {
    code: 'KP2',
    name: 'PCB 2oz & SMT Việt Nam',
    tag: 'FABLESS-LITE',
    detail:
      'Panel V-cut 4–6 up + SMT nội địa (có hóa đơn VAT); TUYỆT ĐỐI không gửi file firmware .bin/.hex cho xưởng gia công.',
  },
  {
    code: 'KP3',
    name: 'Lab ĐHBK & QUATEST 2',
    tag: 'ALLIANCE · E1',
    detail:
      '0 đ Lab FAST/Khoa Điện + kiểm định QUATEST 2; khóa BLE ≤+9 dBm (~13–16 mW < 60 mW) miễn hợp quy theo TT 29/2025.',
  },
  {
    code: 'KP4',
    name: '1–3 Xưởng Pilot Đà Nẵng',
    tag: 'CO-CREATION',
    detail:
      'Đồng sáng tạo App & biên bản; Vòng 1 chỉ dùng vỏ mẫu + Replay, Vòng 2 test thật sau khi qua cổng an toàn 48V.',
  },
  {
    code: 'KP5',
    name: 'Đại lý Miền Trung (Y2+)',
    tag: 'COOPETITION',
    detail:
      'Hợp tác 2 tầng: giới thiệu hưởng 5–7% hoa hồng (không ôm tồn kho/bảo hành), mở đại lý khu vực khi lỗi ổn định ≤4–5%.',
  },
  {
    code: 'KP6',
    name: 'DNIC, SHTT & Logistics',
    tag: 'ECOSYSTEM',
    detail:
      'Kết nối DNIC (01/11/2026), Cục SHTT ĐN; chỉ gửi hộp mạch rời (~185g, thân mạch ~135g, không kèm cell) nên miễn hàng nguy hiểm Class 9 / UN 38.3.',
  },
];

export const PartnershipsSection: React.FC = () => {
  return (
    <section id="kp" className="pitch-scene bg-[#E8F3EC] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <Eyebrow text="KHỐI 8 · KP · NGUYỄN HỮU NGHĨA · HỆ SINH THÁI ĐỐI TÁC" accent="teal" />
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#111827] leading-tight">
              6 nhóm đối tác Win–Win: Mua ngoài khâu nặng vốn, giữ 100% lõi IP
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold bg-[#111827] text-[#F5B82E] px-3 py-1.5 rounded-[4px]">
            <Handshake className="w-4 h-4 text-[#2DD4BF]" />
            <span>KHÔNG LẬP LIÊN DOANH (JV) Y1–Y4 · 0/6 MOU</span>
          </div>
        </div>

        {/* Make vs Buy Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#111827] text-white border-2 border-[#111827] rounded-[6px] p-4 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#2DD4BF] shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <div className="font-mono-tech text-[11px] font-extrabold text-[#2DD4BF]">
                100% TỰ LÀM (MAKE · GIỮ BIÊN &amp; IP TRONG NHÓM)
              </div>
              <p className="text-slate-300 leading-relaxed">
                Thiết kế mạch bảo vệ độc lập, Firmware, AI SOC/SOH, SmartBMS App, nạp code, phủ
                chống ẩm, QC 100% và nắm trực tiếp tài khoản xưởng <code>OrgID</code>.
              </p>
            </div>
          </div>

          <div className="bg-white text-[#111827] border-2 border-[#111827] rounded-[6px] p-4 flex items-start gap-3 shadow-[3px_3px_0px_#0D9488]">
            <CheckCircle2 className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <div className="font-mono-tech text-[11px] font-extrabold text-[#0F766E] flex items-center gap-2">
                <span>THUÊ NGOÀI CÓ KIỂM SOÁT (BUY)</span>
                <EvidenceBadge code="H" />
              </div>
              <p className="text-slate-700 leading-relaxed">
                PCB đồng dày 2oz, hàn SMT, cắt/anod nhôm định hình và đo kiểm độc lập QUATEST 2 —
                kích hoạt tuần tự theo 4 cổng Stage-Gate, không cam kết công nợ mở.
              </p>
            </div>
          </div>
        </div>

        {/* 6 Partner Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {KP_GROUPS.map((kp) => (
            <div key={kp.code} className="tactile-card p-4 bg-white space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] font-extrabold bg-[#F5B82E] text-[#111827] px-2 py-0.5 rounded border border-[#111827]">
                  {kp.code}
                </span>
                <span className="font-mono-tech text-[10px] font-bold text-slate-400">
                  {kp.tag}
                </span>
              </div>
              <div className="font-display font-extrabold text-sm text-[#111827]">{kp.name}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{kp.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
