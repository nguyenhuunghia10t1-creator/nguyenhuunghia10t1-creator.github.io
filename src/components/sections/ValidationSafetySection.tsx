import React from 'react';
import { CheckCircle2, GitBranch, ShieldAlert, ShieldCheck } from 'lucide-react';
import { EvidenceBadge, Eyebrow } from '../ui/Primitives';

const GATES = [
  {
    step: 'GATE 1 · KHẢO SÁT [E3]',
    condition: '12 tổ chức ĐN (8 xưởng + 2 xe cũ + 2 đội xe)',
    pass: '≥ 5/8 xưởng xác nhận chi phí bảo hành / pin ảo thực',
    failAction: 'PIVOT PA2: Máy chẩn đoán để bàn (~2,5 tr · BOM 1,5 tr)',
    failColor: '#D97706',
  },
  {
    step: 'GATE 2 · AN TOÀN 48V',
    condition: '10 mẫu MVP 48V–40A · Bài thử B01–B14 & QUATEST 2',
    pass: '100% cắt bảo vệ độc lập B04–B07 (hardware_validated = true)',
    failAction: 'STOP CỨNG: Cấm gắn thử pin 48V thật tại xưởng',
    failColor: '#E85D3F',
  },
  {
    step: 'GATE 3 · ĐƠN TRẢ TIỀN',
    condition: 'Demo bàn thợ sau khi qua cổng an toàn (bỏ qua lời khen M0)',
    pass: '1–2 xưởng ký đơn thử trả tiền 5–10 bộ @ 800k–850k',
    failAction: 'Mở khóa 24,25 triệu sản xuất Lô đầu 50 bộ',
    failColor: '#0D9488',
  },
  {
    step: 'GATE 4 · CHẤT LƯỢNG & MỞ RỘNG',
    condition: 'Vận hành Q1–Q4 Năm 1 tại 1–3 xưởng Anchor ĐN',
    pass: 'Lỗi thực địa ≤ 4–5% · Tỷ lệ đặt lại ≥ 75% · Q4 đạt 30 bộ/th',
    failAction: 'Nếu ≥ 2/50 bộ lỗi → Dừng rà soát thiết kế ngay',
    failColor: '#111827',
  },
];

export const ValidationSafetySection: React.FC = () => {
  return (
    <section id="validation" className="pitch-scene bg-[#E8F3EC] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="max-w-3xl">
          <Eyebrow text="08 · MINH BẠCH BẰNG CHỨNG · CỔNG STAGE-GATE & PHƯƠNG ÁN PIVOT" accent="teal" />
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#111827] leading-tight">
            Không giải ngân mù: Tách rạch ròi kết quả Lab &amp; Cổng thực chứng
          </h2>
        </div>

        {/* Honest 2-Box Disclosure Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="tactile-card p-5 bg-white space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-display font-extrabold text-sm text-[#0F766E]">
                <ShieldCheck className="w-5 h-5" />
                <span>ĐÃ CHỨNG MINH TẠI LAB (PBL5 · 24/11/2026)</span>
              </div>
              <EvidenceBadge code="LB/TECH" />
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                <span>
                  Random Forest SOH (LFP @30°C): <strong>Macro-MAE 0,8973 pp</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                <span>
                  Phần mềm &amp; EvaluationGuard: <strong>110/110 pytest PASS</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                <span>
                  Mạch phần cứng thực tế <strong>1S1P / sơ đồ 2S1P</strong> đo V/I/T tại bàn.
                </span>
              </li>
            </ul>
          </div>

          <div className="tactile-card p-5 bg-[#FFFBF2] border-[#E85D3F] space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-display font-extrabold text-sm text-[#E85D3F]">
                <ShieldAlert className="w-5 h-5" />
                <span>CHƯA XÁC NHẬN — CỔNG CỨNG TRƯỚC THƯƠNG MẠI</span>
              </div>
              <EvidenceBadge code="E3" />
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="font-mono-tech font-bold text-[#E85D3F]">•</span>
                <span>
                  Bản thương mại 13S–16S 48V–40A: <code>hardware_validated = false</code>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono-tech font-bold text-[#E85D3F]">•</span>
                <span>
                  Khảo sát B2B có biên bản: <strong>0 / 12 tổ chức</strong> · Đối tác ký MOU:{' '}
                  <strong>0 / 6 nhóm</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono-tech font-bold text-[#E85D3F]">•</span>
                <span>
                  Chưa nghiệm thu <code>IP65</code> và chưa đối chứng trực tiếp trên bàn tải với
                  JBD/DALY.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* 4-Stage Go / Pivot / Stop Rail */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {GATES.map((g) => (
            <div
              key={g.step}
              className="tactile-card p-4 bg-white flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="font-mono-tech text-[10px] font-extrabold text-[#111827] bg-[#F5B82E] px-2 py-0.5 rounded inline-block">
                  {g.step}
                </div>
                <div className="font-display font-bold text-sm text-[#111827] leading-snug">
                  {g.condition}
                </div>
                <p className="text-xs text-slate-600">
                  <strong>Đạt:</strong> {g.pass}
                </p>
              </div>
              <div
                className="text-[11px] font-bold text-white rounded p-2.5 leading-snug"
                style={{ backgroundColor: g.failColor }}
              >
                {g.failAction}
              </div>
            </div>
          ))}
        </div>

        {/* Quantified Pivot PA2 Callout */}
        <div className="bg-[#111827] text-white border-2 border-[#111827] rounded-[6px] p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <GitBranch className="w-5 h-5 text-[#F5B82E] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-mono-tech text-[11px] font-extrabold text-[#F5B82E]">
                PHƯƠNG ÁN DỰ PHÒNG ĐỊNH LƯỢNG · PIVOT PA2 (KHI H1 KHÔNG ĐẠT)
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Nếu xưởng từ chối thay BMS nhúng trong pack, nhóm đóng gói cùng lõi AI thành{' '}
                <strong>Thiết bị chẩn đoán SOH/SOC đặt tại bàn (~2,50 tr · BOM ~1,50 tr)</strong>,
                lấp khoảng trống giữa đồng hồ nội trở <strong>YR1035+ (0,8–1,75 tr)</strong> và máy
                xả <strong>EBC-B20H (5,5–6,8 tr · 3–5 giờ/pack)</strong>.
              </p>
            </div>
          </div>
          <EvidenceBadge code="EST" dark />
        </div>
      </div>
    </section>
  );
};
