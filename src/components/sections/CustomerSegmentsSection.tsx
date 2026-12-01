import React, { useState } from 'react';
import { Building2, CheckCircle2, Layers, RefreshCw, UserCheck, Users, Wrench } from 'lucide-react';
import { EvidenceBadge, Eyebrow } from '../ui/Primitives';

const FUNNEL_TIERS = [
  {
    id: 'tam',
    label: 'TAM Toàn quốc',
    orgs: '~2.500 tổ chức',
    detail: '~750 xưởng CS1 · Cầu ~58,5k–67,5k pack/năm',
    width: '100%',
    color: '#1E293B',
    badge: 'EST',
    note: 'Dư địa mở rộng dài hạn cho xưởng độc lập & đội xe CS3.',
  },
  {
    id: 'central',
    label: 'SAM Miền Trung (Y3–Y4)',
    orgs: '~380 tổ chức',
    detail: '110–130 xưởng CS1 · ~500–600 Smart BMS/tháng',
    width: '88%',
    color: '#0F766E',
    badge: 'EST',
    note: 'Động lực sinh lời bắt buộc: chỉ cần 6–8 xưởng (<7% CS1) để hoàn vốn.',
  },
  {
    id: 'newdn',
    label: 'Đà Nẵng mới (Y2 · NQ 202/2025)',
    orgs: '~52 tổ chức',
    detail: '~18 xưởng CS1 · 108–144 pack/tháng (gồm Quảng Nam cũ)',
    width: '76%',
    color: '#0D9488',
    badge: 'EST',
    note: 'Dân số >3,06 triệu [E1], ước 105k–123k xe điện 2 bánh.',
  },
  {
    id: 'coredn',
    label: 'SAM Đà Nẵng lõi (Y1)',
    orgs: '36 tổ chức (12 CS1)',
    detail: '3–4 Anchor CS1-A + 8–9 Mid CS1-B · 84–108 pack/tháng',
    width: '66%',
    color: '#D97706',
    badge: 'EST',
    note: 'Rút từ 19 OrgID công khai [E2] ÷ 20% hiện diện online × lọc 55%×80%×85%.',
  },
  {
    id: 'som',
    label: 'SOM Năm 1 (Kiểm chứng)',
    orgs: '1 → 3 xưởng · 240 bộ',
    detail: 'Q1:30 → Q2:48 → Q3:72 → Q4:90 bộ (204 triệu)',
    width: '56%',
    color: '#E85D3F',
    badge: 'EST',
    note: 'Chiếm 25% của 12 CS1; nằm gọn trong trần QC ≤40 bộ/tháng của 7 SV.',
  },
];

const ROLES = [
  {
    id: 'buyer',
    icon: Building2,
    tag: 'NGƯỜI MUA · BUYER',
    who: 'Chủ xưởng đóng pin (CS1)',
    focus: 'Pack 5,5–9,0 triệu (13S–16S, 25–50Ah)',
    needs: [
      'Cắt đứt lỗ bảo hành oan 1,5–3,0 triệu/ca bằng Event Log.',
      'Giá sỉ 850k hợp lý, có bán gói “Pin SmartBMS” tăng uy tín.',
      'Hỗ trợ đổi/sửa nhanh ngay tại Đà Nẵng, không phải chờ nhập lại.',
    ],
  },
  {
    id: 'user',
    icon: Wrench,
    tag: 'NGƯỜI DÙNG · USER',
    who: 'Kỹ thuật viên lắp ráp',
    focus: 'Thao tác trực tiếp tại bàn thợ',
    needs: [
      'Dây lực hàn sẵn + giắc chống ngược cực giảm sai sót.',
      'App tiếng Việt chọn preset 1 chạm (mục tiêu ≤5 phút/pack).',
      'Quét QR trên mạch để tra mã lỗi tức thì thay vì dịch tiếng Trung.',
    ],
  },
  {
    id: 'rider',
    icon: UserCheck,
    tag: 'NGƯỜI THỤ HƯỞNG · B2B2C',
    who: 'Chủ xe điện (CS5)',
    focus: 'Nhận app & biên bản pin kèm pack mới',
    needs: [
      'Theo dõi SOC/SOH, nhiệt độ & cảnh báo sớm trên điện thoại.',
      'Yên tâm khi nhận biên bản kiểm tra pin minh bạch từ xưởng.',
      'Tạo truyền miệng giúp xưởng kéo thêm khách đóng pack tầm trung–cao.',
    ],
  },
];

export const CustomerSegmentsSection: React.FC = () => {
  const [selectedTier, setSelectedTier] = useState(FUNNEL_TIERS[3]);
  const [verifyMode, setVerifyMode] = useState<'bottom' | 'top'>('bottom');
  const [activeRole, setActiveRole] = useState(ROLES[0]);

  return (
    <section id="cs" className="pitch-scene bg-[#FAF7F2] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <Eyebrow text="KHỐI 1 · CS · TRỊNH QUANG KHẢI · PHÂN KHÚC & QUY MÔ" accent="coral" />
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-[#111827] leading-tight">
              Đánh ngách B2B: Xưởng đóng pin tầm trung–cao tại Đà Nẵng lõi
            </h2>
          </div>
          <div className="flex items-center gap-2 font-mono-tech text-xs font-bold bg-[#111827] text-white px-3 py-1.5 rounded-[4px]">
            <Users className="w-4 h-4 text-[#2DD4BF]" />
            <span>KHÔNG CẠNH TRANH PACK RẺ 2,5–3,5 TRIỆU</span>
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT: Interactive Funnel + 2-Way Cross-Check */}
          <div className="lg:col-span-7 tactile-card p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#E85D3F]" />
                <h3 className="font-display font-extrabold text-base text-[#111827]">
                  Phễu địa lý đồng tâm (chạm từng tầng xem công thức)
                </h3>
              </div>
              <EvidenceBadge code="EST" />
            </div>

            {/* Stepped Funnel Bars */}
            <div className="space-y-2.5 flex flex-col items-center">
              {FUNNEL_TIERS.map((tier) => {
                const isSelected = selectedTier.id === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTier(tier)}
                    style={{
                      width: tier.width,
                      backgroundColor: tier.color,
                    }}
                    className={`rounded-[5px] px-4 py-2.5 text-white border-2 border-[#111827] text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'ring-2 ring-[#F5B82E] shadow-[4px_4px_0px_#111827] scale-[1.01]'
                        : 'opacity-90 hover:opacity-100'
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-bold leading-tight">{tier.label}</span>
                    <span className="font-mono-tech text-xs sm:text-sm font-extrabold whitespace-nowrap">
                      {tier.orgs}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Tier Inspector */}
            <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[5px] p-3.5 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-extrabold text-sm text-[#111827]">
                  {selectedTier.label}: <span className="text-[#E85D3F]">{selectedTier.orgs}</span>
                </span>
                <EvidenceBadge code={selectedTier.badge} />
              </div>
              <div className="text-xs font-semibold text-slate-700">{selectedTier.detail}</div>
              <div className="text-xs text-slate-600">{selectedTier.note}</div>
            </div>

            {/* 2-Way Cross-Check Switcher */}
            <div className="pt-2 border-t border-dashed border-slate-300 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] font-bold uppercase text-slate-600">
                  Kiểm chéo cầu Đà Nẵng lõi (2 phương pháp độc lập)
                </span>
                <div className="inline-flex rounded-[4px] border-2 border-[#111827] overflow-hidden text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setVerifyMode('bottom')}
                    className={`px-2.5 py-1 cursor-pointer ${
                      verifyMode === 'bottom'
                        ? 'bg-[#111827] text-[#F5B82E]'
                        : 'bg-white text-slate-700'
                    }`}
                  >
                    Bottom-Up (19 OrgID)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVerifyMode('top')}
                    className={`px-2.5 py-1 cursor-pointer ${
                      verifyMode === 'top'
                        ? 'bg-[#111827] text-[#F5B82E]'
                        : 'bg-white text-slate-700'
                    }`}
                  >
                    Top-Down (Số xe EV)
                  </button>
                </div>
              </div>

              {verifyMode === 'bottom' ? (
                <div className="bg-[#E8F3EC] border border-[#0D9488] rounded-[5px] p-3 text-xs text-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong>19 OrgID công khai</strong> <EvidenceBadge code="E2" /> (Pin Thanh Long,
                    HP ASIA, Như Yến…) ÷ 20% online × 55%×80%×85% = <strong>36 SAM (12 CS1)</strong>
                  </span>
                  <span className="font-mono-tech font-extrabold text-[#0F766E]">
                    ⇒ 84–108 pack/tháng
                  </span>
                </div>
              ) : (
                <div className="bg-[#FEF3C7] border border-[#D97706] rounded-[5px] p-3 text-xs text-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong>70k–85k xe ĐN lõi</strong> (105k–123k ĐN mới) <EvidenceBadge code="E1" />{' '}
                    × 18–20% thay pin × 12–14% độc lập × 45–50% tầm trung
                  </span>
                  <span className="font-mono-tech font-extrabold text-[#B45309]">
                    ⇒ 70–113 pack/tháng (khớp!)
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: 3-Role B2B2C Tabs + Two-Tier Repurchase */}
          <div className="lg:col-span-5 space-y-4">
            {/* B2B2C Interactive Role Card */}
            <div className="tactile-card p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-extrabold text-base text-[#111827]">
                  3 vai trò B2B2C trong một bộ pin
                </h3>
                <EvidenceBadge code="H" />
              </div>

              <div className="grid grid-cols-3 gap-2">
                {ROLES.map((r) => {
                  const Icon = r.icon;
                  const active = activeRole.id === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setActiveRole(r)}
                      className={`p-2.5 rounded-[5px] border-2 text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#111827] text-white border-[#111827] shadow-[3px_3px_0px_#0D9488]'
                          : 'bg-[#FAF7F2] text-slate-700 border-slate-300 hover:border-[#111827]'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 mb-1 ${active ? 'text-[#2DD4BF]' : 'text-slate-500'}`}
                      />
                      <div className="font-display font-bold text-xs leading-tight">
                        {r.id === 'buyer' ? 'Chủ xưởng' : r.id === 'user' ? 'Kỹ thuật viên' : 'Chủ xe'}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[5px] p-4 space-y-2.5">
                <div>
                  <div className="font-mono-tech text-[10px] font-bold text-[#E85D3F]">
                    {activeRole.tag}
                  </div>
                  <div className="font-display font-extrabold text-base text-[#111827]">
                    {activeRole.who}
                  </div>
                  <div className="text-xs text-slate-500">{activeRole.focus}</div>
                </div>
                <ul className="space-y-1.5">
                  {activeRole.needs.map((n) => (
                    <li key={n} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5" />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Two-Tier Repurchase & Anti-Duplication Card */}
            <div className="tactile-card-teal p-4 bg-white space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-display font-extrabold text-sm text-[#111827]">
                  <RefreshCw className="w-4 h-4 text-[#0D9488]" />
                  <span>Mua lặp lại 2 tầng &amp; Chống đếm trùng</span>
                </div>
                <EvidenceBadge code="EST" />
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="bg-[#E8F3EC] p-2.5 rounded border border-[#0D9488]/40">
                  <div className="font-mono-tech text-[10px] font-bold text-[#0F766E]">
                    XƯỞNG ANCHOR (CS1-A)
                  </div>
                  <div className="font-display font-extrabold text-base text-[#111827]">
                    2–4 tuần / đơn
                  </div>
                  <div className="text-[11px] text-slate-600">8–10 bộ/tháng (12–24 đơn/năm)</div>
                </div>
                <div className="bg-[#FAF7F2] p-2.5 rounded border border-slate-300">
                  <div className="font-mono-tech text-[10px] font-bold text-slate-500">
                    CHỦ XE CUỐI (CS5)
                  </div>
                  <div className="font-display font-extrabold text-base text-[#111827]">
                    3–8 năm / pack
                  </div>
                  <div className="text-[11px] text-slate-600">NMC 3–5 năm · LFP 5–8 năm</div>
                </div>
              </div>

              <p className="text-[11px] text-slate-600 leading-relaxed">
                <strong>Quy tắc OrgID ≠ SiteID:</strong> Chuỗi nhiều cơ sở (vd. Như Yến 3 điểm) chỉ
                đếm là <strong>1 OrgID</strong>; chỉ ghi nhận <em>Active Repeat</em> khi xưởng đã lắp{' '}
                <strong>≥70% lô đầu</strong> và ký đơn 2 trả tiền.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
