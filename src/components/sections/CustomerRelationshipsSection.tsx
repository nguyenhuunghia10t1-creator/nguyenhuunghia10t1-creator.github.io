import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Headphones,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { Eyebrow } from '../ui/Primitives';

const CR_TABS = [
  { id: 0, badge: 'CR · 1/3', label: 'Hỗ trợ trực tiếp', stage: 'NHÓM 1–2/6 · HỖ TRỢ TRỰC TIẾP' },
  { id: 1, badge: 'CR · 2/3', label: 'Tự chủ & Tự động', stage: 'NHÓM 3–4/6 · TỰ CHỦ & TỰ ĐỘNG' },
  { id: 2, badge: 'CR · 3/3', label: 'Gắn kết & Cải tiến', stage: 'NHÓM 5–6/6 · GẮN KẾT & CẢI TIẾN' },
];

export const CustomerRelationshipsSection: React.FC = () => {
  const [tab, setTab] = useState(0);
  const current = CR_TABS[tab];

  return (
    <section id="cr" className="pitch-scene bg-[#E8F3EC] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Context & 3-Tab Tactile Switcher */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <Eyebrow
              text={`KHỐI 4 · CUSTOMER RELATIONSHIPS · NGUYỄN TRƯỜNG THỊNH · ${current.stage}`}
              accent="coral"
            />
            <div className="flex flex-wrap items-center gap-2">
              {CR_TABS.map((t) => {
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`px-3 py-2 rounded-[6px] border-2 text-xs font-bold cursor-pointer transition-all inline-flex items-center gap-2 ${
                      active
                        ? 'bg-[#111827] text-white border-[#111827] shadow-[3px_3px_0px_#E85D3F] -translate-x-0.5 -translate-y-0.5'
                        : 'bg-white text-[#111827] border-[#111827] hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <span
                      className={`font-mono-tech text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                        active
                          ? 'bg-[#F5B82E] text-[#111827]'
                          : 'bg-[#FAF7F2] text-[#E85D3F] border border-slate-300'
                      }`}
                    >
                      {t.badge}
                    </span>
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setTab((s) => Math.max(0, s - 1))}
              disabled={tab === 0}
              className="tactile-btn-secondary px-3 py-1.5 disabled:opacity-35 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              aria-label="Mục Customer Relationships trước"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Trước</span>
            </button>
            <span className="font-mono-tech text-xs font-extrabold px-3 py-2 rounded-[5px] bg-[#111827] text-[#F5B82E] border-2 border-[#111827]">
              {tab + 1} / 3
            </span>
            <button
              type="button"
              onClick={() => setTab((s) => Math.min(CR_TABS.length - 1, s + 1))}
              disabled={tab === CR_TABS.length - 1}
              className="tactile-btn-secondary px-3 py-1.5 disabled:opacity-35 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              aria-label="Mục Customer Relationships tiếp"
            >
              <span>Tiếp</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Native NowaPlanet Tactile Content Canvas */}
        <div className="tactile-card-coral bg-white overflow-hidden">
          {/* ============================================================== */}
          {/* TAB 1/3: Nhóm 1–2/6 — Hỗ trợ cá nhân & Hỗ trợ cá nhân đặc biệt */}
          {/* ============================================================== */}
          {tab === 0 && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#111827] leading-tight">
                    Hỗ trợ cá nhân &amp;{' '}
                    <span className="amber-highlight">Hỗ trợ cá nhân đặc biệt</span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mt-1">
                    4. Customer Relationships · Quan hệ khách hàng — Đồng hành trực tiếp &amp; chính sách bảo hành minh bạch
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#FFEDD5] text-[#C2410C] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <Headphones className="w-3.5 h-3.5" />
                  NHÓM 1–2/6 · HỖ TRỢ TRỰC TIẾP
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* Left Card: Hỗ trợ cá nhân */}
                <div className="lg:col-span-5 relative bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#111827] p-5 sm:p-6 space-y-4 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0D9488]" />
                  <div className="flex items-start justify-between gap-3 pt-1">
                    <div>
                      <div className="font-mono-tech text-[11px] font-extrabold text-[#0F766E] uppercase tracking-wider">
                        HỖ TRỢ CÁ NHÂN
                      </div>
                      <h3 className="font-display font-extrabold text-lg text-[#111827] leading-snug mt-0.5">
                        Đồng hành lắp đặt &amp; Kênh chat kỹ thuật trực tiếp
                      </h3>
                    </div>
                    <span className="w-9 h-9 rounded-[5px] bg-[#CCFBF1] text-[#0F766E] border-2 border-[#111827] flex items-center justify-center shrink-0">
                      <Headphones className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#111827]">
                          Kỹ sư kèm cặp khối pin đầu tiên (30–45 phút):
                        </strong>{' '}
                        Trực tiếp hướng dẫn thợ kiểm tra giắc cắm, gắn 3 cảm biến nhiệt và xuất thử
                        nhật ký pin để hạn chế lỗi đấu nối.
                      </span>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#111827]">
                          Kênh Zalo hỗ trợ trong giờ làm việc:
                        </strong>{' '}
                        Tiếp nhận ảnh/video báo lỗi và phản hồi trong vòng 2 giờ (Thứ 2 – Thứ 7).
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Card: Hỗ trợ cá nhân đặc biệt */}
                <div className="lg:col-span-7 relative bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#E85D3F] p-5 sm:p-6 space-y-4 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#E85D3F]" />
                  <div className="flex items-start justify-between gap-3 pt-1">
                    <div>
                      <div className="font-mono-tech text-[11px] font-extrabold text-[#E85D3F] uppercase tracking-wider">
                        HỖ TRỢ CÁ NHÂN ĐẶC BIỆT
                      </div>
                      <h3 className="font-display font-extrabold text-lg text-[#111827] leading-snug mt-0.5">
                        Đầu mối riêng theo từng xưởng &amp; Chính sách bảo hành minh bạch
                      </h3>
                    </div>
                    <span className="w-9 h-9 rounded-[5px] bg-[#FFEDD5] text-[#C2410C] border-2 border-[#111827] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#E85D3F] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#111827]">
                          01 kỹ sư phụ trách riêng mỗi xưởng thân thiết:
                        </strong>{' '}
                        Lưu sẵn thông số pin hay đóng của xưởng và chủ động nhắc lô định kỳ (2–4
                        tuần/lần).
                      </span>
                    </div>
                    <div className="bg-[#E8F3EC] border border-[#0D9488]/40 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#111827]">
                          Bảo hành 3 tầng tại phòng lab Đà Nẵng:
                        </strong>{' '}
                        7 ngày đầu đổi mới 1-đổi-1 (24–48h) · Ngày 8 đến hết tháng 3 sửa miễn phí
                        (2–3 ngày làm việc nhờ lớp phủ chống ẩm tháo sửa được) · Sau tháng 3 sửa
                        tính phí linh kiện ưu đãi.
                      </span>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#E85D3F] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#111827]">Phân định lỗi công bằng:</strong> Đối
                        chiếu tem, ngoại quan và nhật ký hộp đen; tách rõ công mở pin và loại trừ
                        lỗi đấu ngược cực/ngập nước.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 2/3: Nhóm 3–4/6 — Tự phục vụ & Dịch vụ tự động hóa          */}
          {/* ============================================================== */}
          {tab === 1 && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#111827] leading-tight">
                    Tự phục vụ &amp;{' '}
                    <span className="amber-highlight">Dịch vụ tự động hóa</span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mt-1">
                    4. Customer Relationships · Quan hệ khách hàng — Chủ động tra cứu &amp; ghi nhận tự động
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#E8F3EC] text-[#0F766E] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <Cpu className="w-3.5 h-3.5" />
                  NHÓM 3–4/6 · TỰ CHỦ &amp; TỰ ĐỘNG
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
                {/* Left Card: Tự phục vụ */}
                <div className="relative bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#111827] p-5 sm:p-6 space-y-4 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0D9488]" />
                  <div className="flex items-start justify-between gap-3 pt-1">
                    <div>
                      <div className="font-mono-tech text-[11px] font-extrabold text-[#0F766E] uppercase tracking-wider">
                        TỰ PHỤC VỤ
                      </div>
                      <h3 className="font-display font-extrabold text-lg text-[#111827] leading-snug mt-0.5">
                        Tài liệu trực quan tại bàn thợ &amp; Tự tra cứu nhật ký pin
                      </h3>
                    </div>
                    <span className="w-9 h-9 rounded-[5px] bg-[#CCFBF1] text-[#0F766E] border-2 border-[#111827] flex items-center justify-center shrink-0">
                      <BookOpen className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#111827]">
                          Bộ hướng dẫn nhanh trong mỗi hộp mạch:
                        </strong>{' '}
                        Sơ đồ đấu dây tiếng Việt 1 trang ép plastic treo tại bàn hàn + video thao
                        tác 3 phút + mã QR tra cứu lỗi cơ bản (giảm 60–70% cuộc gọi hỏi lặp).
                      </span>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#111827]">
                          Tự đọc nhật ký lỗi không tốn phí thuê bao:
                        </strong>{' '}
                        Thợ tự kết nối Bluetooth đọc dữ liệu ngay trên mạch và xuất file PDF bàn
                        giao cho khách.
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Dịch vụ tự động hóa */}
                <div className="relative bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#0D9488] p-5 sm:p-6 space-y-4 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#F5B82E]" />
                  <div className="flex items-start justify-between gap-3 pt-1">
                    <div>
                      <div className="font-mono-tech text-[11px] font-extrabold text-[#B45309] uppercase tracking-wider">
                        DỊCH VỤ TỰ ĐỘNG HÓA
                      </div>
                      <h3 className="font-display font-extrabold text-lg text-[#111827] leading-snug mt-0.5">
                        Ghi nhật ký tự động &amp; Chẩn đoán tiếng Việt
                      </h3>
                    </div>
                    <span className="w-9 h-9 rounded-[5px] bg-[#FEF3C7] text-[#B45309] border-2 border-[#111827] flex items-center justify-center shrink-0">
                      <Cpu className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white border-2 border-[#111827] rounded-[6px] p-4 shadow-[2px_2px_0px_#111827] text-sm text-slate-700 leading-relaxed">
                      <strong className="text-[#0F766E]">
                        Ghi nhật ký &amp; Cảnh báo lỗi tự động:
                      </strong>{' '}
                      Mạch tự động ghi nhận các sự kiện quá nhiệt, quá dòng, sạc sai điện áp và lệch
                      cell; sao lưu định kỳ 24 tháng trên hệ thống.
                    </div>
                    <div className="bg-white border-2 border-[#111827] rounded-[6px] p-4 shadow-[2px_2px_0px_#111827] text-sm text-slate-700 leading-relaxed">
                      <strong className="text-[#0F766E]">
                        Thông báo cập nhật ứng dụng &amp; Chẩn đoán nhanh:
                      </strong>{' '}
                      Ứng dụng tự thông báo phiên bản phần mềm mới và hiển thị trạng thái sức khỏe
                      pin trực quan bằng tiếng Việt.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 3/3: Nhóm 5–6/6 — Cộng đồng & Đồng sáng tạo                 */}
          {/* ============================================================== */}
          {tab === 2 && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#111827] leading-tight">
                    Cộng đồng &amp;{' '}
                    <span className="amber-highlight">Đồng sáng tạo</span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mt-1">
                    4. Customer Relationships · Quan hệ khách hàng — Gắn kết xưởng pin khu vực &amp; cải tiến liên tục
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#FEF3C7] text-[#B45309] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <Users className="w-3.5 h-3.5" />
                  NHÓM 5–6/6 · GẮN KẾT &amp; CẢI TIẾN
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
                {/* Left Column: Cộng đồng */}
                <div className="relative bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#0D9488] p-5 sm:p-6 space-y-4 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0D9488]" />
                  <div className="flex items-start justify-between gap-3 pt-1">
                    <div>
                      <div className="font-mono-tech text-[11px] font-extrabold text-[#0F766E] uppercase tracking-wider">
                        CỘNG ĐỒNG
                      </div>
                      <h3 className="font-display font-extrabold text-lg text-[#111827] leading-snug mt-0.5">
                        Mạng lưới kỹ thuật &amp; giới thiệu tự nhiên
                      </h3>
                    </div>
                    <span className="w-9 h-9 rounded-[5px] bg-[#CCFBF1] text-[#0F766E] border-2 border-[#111827] flex items-center justify-center shrink-0">
                      <Users className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white border-2 border-[#111827] rounded-[6px] p-4 shadow-[2px_2px_0px_#111827] text-sm text-slate-700 leading-relaxed">
                      <strong className="text-[#0F766E]">
                        Nhóm Zalo kỹ thuật cho các xưởng pin khu vực:
                      </strong>{' '}
                      Nơi chủ xưởng và thợ tại Đà Nẵng – Miền Trung chia sẻ kinh nghiệm đóng pin an
                      toàn, cách xử lý lỗi và cập nhật tính năng mới.
                    </div>
                    <div className="bg-white border-2 border-[#111827] rounded-[6px] p-4 shadow-[2px_2px_0px_#111827] text-sm text-slate-700 leading-relaxed">
                      <strong className="text-[#0F766E]">
                        Kết nối giới thiệu tự nhiên trong ngành:
                      </strong>{' '}
                      Tạo uy tín thực tế từ các xưởng sử dụng đầu tiên và nhà cung cấp cell pin để
                      giới thiệu mở rộng sang xưởng lân cận.
                    </div>
                  </div>
                </div>

                {/* Right Card: Đồng sáng tạo */}
                <div className="relative bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#E85D3F] p-5 sm:p-6 space-y-4 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#E85D3F]" />
                  <div className="flex items-start justify-between gap-3 pt-1">
                    <div>
                      <div className="font-mono-tech text-[11px] font-extrabold text-[#E85D3F] uppercase tracking-wider">
                        ĐỒNG SÁNG TẠO
                      </div>
                      <h3 className="font-display font-extrabold text-lg text-[#111827] leading-snug mt-0.5">
                        Cùng 1–3 xưởng tiên phong hoàn thiện sản phẩm thực tế
                      </h3>
                    </div>
                    <span className="w-9 h-9 rounded-[5px] bg-[#FFEDD5] text-[#C2410C] border-2 border-[#111827] flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#E85D3F] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#111827]">
                          Tinh chỉnh theo thói quen của thợ Việt:
                        </strong>{' '}
                        Thu thập góp ý định kỳ hằng tháng để điều chỉnh từ ngữ tiếng Việt trên App,
                        mẫu biên bản bàn giao pin và ngưỡng cảnh báo nhiệt miền Trung.
                      </span>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#E85D3F] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#111827]">
                          Cải tiến liên tục phần cứng &amp; phần mềm:
                        </strong>{' '}
                        Phản hồi thực tế về kích thước vỏ, giắc cắm và báo lỗi được đưa thẳng vào
                        các đợt nâng cấp tiếp theo.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
