import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Headphones,
  MapPin,
  Package,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { Eyebrow } from '../ui/Primitives';

const CH_TABS = [
  { id: 0, badge: 'CH · 1/3', label: 'Nhận thức', stage: 'GIAI ĐOẠN 1/5 · NHẬN THỨC' },
  { id: 1, badge: 'CH · 2/3', label: 'Đánh giá & Mua', stage: 'GIAI ĐOẠN 2–3/5 · ĐÁNH GIÁ & MUA' },
  { id: 2, badge: 'CH · 3/3', label: 'Bàn giao & Hậu mãi', stage: 'GIAI ĐOẠN 4–5 · BÀN GIAO & HẬU MÃI' },
];

export const ChannelsSection: React.FC = () => {
  const [tab, setTab] = useState(0);
  const current = CH_TABS[tab];

  return (
    <section id="ch" className="pitch-scene bg-[#FAF7F2] bg-tech-grid-light py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Context & 3-Tab Tactile Switcher */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <Eyebrow
              text={`KHỐI 3 · CHANNELS · NGUYỄN TRƯỜNG THỊNH · ${current.stage}`}
              accent="teal"
            />
            <div className="flex flex-wrap items-center gap-2">
              {CH_TABS.map((t) => {
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`px-3 py-2 rounded-[6px] border-2 text-xs font-bold cursor-pointer transition-all inline-flex items-center gap-2 ${
                      active
                        ? 'bg-[#111827] text-white border-[#111827] shadow-[3px_3px_0px_#0D9488] -translate-x-0.5 -translate-y-0.5'
                        : 'bg-white text-[#111827] border-[#111827] hover:bg-[#E8F3EC]'
                    }`}
                  >
                    <span
                      className={`font-mono-tech text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                        active
                          ? 'bg-[#F5B82E] text-[#111827]'
                          : 'bg-[#FAF7F2] text-[#0F766E] border border-slate-300'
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
              aria-label="Mục Channels trước"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Trước</span>
            </button>
            <span className="font-mono-tech text-xs font-extrabold px-3 py-2 rounded-[5px] bg-[#111827] text-[#F5B82E] border-2 border-[#111827]">
              {tab + 1} / 3
            </span>
            <button
              type="button"
              onClick={() => setTab((s) => Math.min(CH_TABS.length - 1, s + 1))}
              disabled={tab === CH_TABS.length - 1}
              className="tactile-btn-secondary px-3 py-1.5 disabled:opacity-35 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              aria-label="Mục Channels tiếp"
            >
              <span>Tiếp</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Native NowaPlanet Tactile Content Canvas */}
        <div className="tactile-card-teal bg-white overflow-hidden">
          {/* ============================================================== */}
          {/* TAB 1/3: Giai đoạn 1/5 — Nâng cao nhận thức khách hàng          */}
          {/* ============================================================== */}
          {tab === 0 && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#111827] leading-tight">
                    Nâng cao{' '}
                    <span className="amber-highlight">nhận thức khách hàng</span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mt-1">
                    3. Channels · Kênh phân phối — Tiếp cận trực tiếp &amp; truyền thông kỹ thuật
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#E8F3EC] text-[#0F766E] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <MapPin className="w-3.5 h-3.5" />
                  GIAI ĐOẠN 1/5 · NHẬN THỨC
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
                {/* Left Card: Tiếp cận trực tiếp */}
                <div className="relative bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#111827] p-5 sm:p-6 space-y-4 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0D9488]" />
                  <div className="flex items-start justify-between gap-3 pt-1">
                    <h3 className="font-display font-extrabold text-lg text-[#111827] leading-snug">
                      Tiếp cận trực tiếp tại các xưởng đóng pin (Đà Nẵng)
                    </h3>
                    <span className="w-9 h-9 rounded-[5px] bg-[#CCFBF1] text-[#0F766E] border-2 border-[#111827] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#111827]">Trọng tâm đúng khách hàng:</strong> Gặp
                        trực tiếp chủ xưởng và thợ đóng pin xe điện phân khúc trung – cao cấp
                        (5,5–9,0 triệu/khối).
                      </span>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#111827]">Quét thực địa theo địa bàn:</strong> Từ
                        19 cơ sở tìm được công khai trên mạng, đi khảo sát mở rộng 30 cơ sở tại Đà
                        Nẵng để lọc đúng 12 xưởng phù hợp.
                      </span>
                    </div>
                    <div className="bg-[#FFF7ED] border border-[#E85D3F]/50 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#E85D3F] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#C2410C]">Không bán lẻ trên Shopee/Lazada:</strong>{' '}
                        Tránh người tự lắp đấu sai dây 48V gây hư mạch và mất an toàn.
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Card: Kênh thông tin & truyền thông kỹ thuật */}
                <div className="relative bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#0D9488] p-5 sm:p-6 space-y-4 overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#F5B82E]" />
                  <div className="space-y-4 pt-1">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display font-extrabold text-lg text-[#111827] leading-snug">
                        Kênh thông tin &amp; truyền thông kỹ thuật
                      </h3>
                      <span className="w-9 h-9 rounded-[5px] bg-[#FEF3C7] text-[#B45309] border-2 border-[#111827] flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
                        <span>
                          <strong className="text-[#111827]">Website &amp; Zalo kỹ thuật:</strong>{' '}
                          Cung cấp rõ bảng thông số mạch 48V–40A, bảng giá sỉ minh bạch và hướng dẫn
                          tiếng Việt.
                        </span>
                      </div>
                      <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
                        <span>
                          <strong className="text-[#111827]">
                            Tài liệu quy cách &amp; mẫu báo cáo pin:
                          </strong>{' '}
                          Dùng sơ đồ đấu dây tiếng Việt ép plastic và mẫu biên bản nhật ký lỗi (PDF)
                          để chủ xưởng xem trực tiếp tại bàn thợ.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 2/3: Giai đoạn 2–3/5 — Đánh giá giá trị & Cho phép mua      */}
          {/* ============================================================== */}
          {tab === 1 && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#111827] leading-tight">
                    Đánh giá giá trị &amp;{' '}
                    <span className="amber-highlight">Cho phép khách hàng mua</span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mt-1">
                    3. Channels · Kênh phân phối — Quy trình thử nghiệm an toàn &amp; lộ trình bán hàng
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#FEF3C7] text-[#B45309] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  GIAI ĐOẠN 2–3/5 · ĐÁNH GIÁ &amp; MUA
                </span>
              </div>

              {/* Band 1: Giúp khách hàng đánh giá giá trị */}
              <div className="space-y-3">
                <div className="font-mono-tech text-xs font-extrabold text-[#0F766E] tracking-wider uppercase flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#E85D3F]" />
                  <span>GIÚP KHÁCH HÀNG ĐÁNH GIÁ GIÁ TRỊ</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#111827] p-5 space-y-2 overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#F5B82E]" />
                    <span className="inline-block font-mono-tech text-[10px] font-extrabold bg-[#FEF3C7] text-[#B45309] border border-[#111827] px-2 py-0.5 rounded-[3px] mt-1">
                      VÒNG 1
                    </span>
                    <div className="font-display font-extrabold text-base text-[#111827]">
                      Vòng 1 — Khảo sát sớm an toàn
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Mang vỏ mẫu cơ khí và ứng dụng chạy dữ liệu mô phỏng cho xưởng xem kích thước
                      &amp; giao diện (chưa kẹp pin thật khi mạch 48V chưa nghiệm thu).
                    </p>
                  </div>

                  <div className="relative bg-[#E8F3EC] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#0D9488] p-5 space-y-2 overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0D9488]" />
                    <span className="inline-block font-mono-tech text-[10px] font-extrabold bg-[#0D9488] text-white border border-[#111827] px-2 py-0.5 rounded-[3px] mt-1">
                      VÒNG 2
                    </span>
                    <div className="font-display font-extrabold text-base text-[#111827]">
                      Vòng 2 — Thử tải thực tế tại bàn thợ
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Chỉ sau khi phòng lab ĐH Bách khoa kiểm tra an toàn 48V đạt chuẩn, mang mạch
                      thật cho thợ tự thao tác tiếng Việt và xuất thử nhật ký pin.
                    </p>
                  </div>
                </div>
              </div>

              {/* Band 2: Cho phép khách hàng mua */}
              <div className="space-y-3">
                <div className="font-mono-tech text-xs font-extrabold text-[#E85D3F] tracking-wider uppercase flex items-center gap-2">
                  <ShoppingBag className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>CHO PHÉP KHÁCH HÀNG MUA</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[3px_3px_0px_#111827] p-4 sm:p-5 space-y-2">
                    <span className="font-mono-tech text-[10px] font-extrabold bg-white text-[#111827] border border-[#111827] px-2 py-0.5 rounded-[3px]">
                      BƯỚC ĐỆM · 1–4 BỘ
                    </span>
                    <div className="font-display font-extrabold text-base text-[#111827] leading-snug">
                      Bước đệm mua mẫu dễ tiếp cận
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Xưởng có thể lấy thử 1–4 bộ (990k/bộ); khi chốt đơn sỉ đầu tiên sẽ được trừ
                      lại toàn bộ phần chênh lệch.
                    </p>
                  </div>

                  <div className="bg-[#E8F3EC] border-2 border-[#111827] rounded-[7px] shadow-[3px_3px_0px_#0D9488] p-4 sm:p-5 space-y-2">
                    <span className="font-mono-tech text-[10px] font-extrabold bg-[#111827] text-[#F5B82E] px-2 py-0.5 rounded-[3px]">
                      NĂM 1–2 · 100% TRỰC TIẾP
                    </span>
                    <div className="font-display font-extrabold text-base text-[#111827] leading-snug">
                      Đặt sỉ trực tiếp tại Đà Nẵng (Năm 1–2)
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Bán trực tiếp 100% giá 850k/bộ (tối thiểu 5–10 bộ/đơn) · Thanh toán cọc 50%
                      khi đặt và 50% khi bàn giao.
                    </p>
                  </div>

                  <div className="bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[3px_3px_0px_#E85D3F] p-4 sm:p-5 space-y-2">
                    <span className="font-mono-tech text-[10px] font-extrabold bg-[#FFEDD5] text-[#C2410C] border border-[#111827] px-2 py-0.5 rounded-[3px]">
                      NĂM 3–4 · MIỀN TRUNG
                    </span>
                    <div className="font-display font-extrabold text-base text-[#111827] leading-snug">
                      Mở rộng qua đối tác Miền Trung (Năm 3–4)
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Giữ 70–80% bán trực tiếp và mở thêm 20–30% qua đại lý phụ kiện pin tại các
                      tỉnh lân cận (chiết khấu 5–8%).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 3/3: Giai đoạn 4–5 — Bàn giao & Hỗ trợ sau bán hàng         */}
          {/* ============================================================== */}
          {tab === 2 && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b-2 border-dashed border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#111827] leading-tight">
                    Mang giá trị đến khách hàng &amp;{' '}
                    <span className="amber-highlight">Hỗ trợ sau bán hàng</span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mt-1">
                    3. Channels · Kênh phân phối — Bàn giao tận xưởng, vận chuyển gọn nhẹ &amp; bảo hành tại Đà Nẵng
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-extrabold bg-[#E8F3EC] text-[#0F766E] border-2 border-[#111827] px-3 py-1 rounded-[4px]">
                  <Package className="w-3.5 h-3.5" />
                  GIAI ĐOẠN 4–5 · BÀN GIAO &amp; HẬU MÃI
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
                {/* Left Card: Mang giá trị đến cho khách hàng */}
                <div className="relative bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#111827] p-5 sm:p-6 space-y-4 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0D9488]" />
                  <div className="flex items-start justify-between gap-3 pt-1">
                    <div>
                      <div className="font-mono-tech text-[11px] font-extrabold text-[#0F766E] uppercase tracking-wider">
                        MANG GIÁ TRỊ ĐẾN CHO KHÁCH HÀNG
                      </div>
                      <h3 className="font-display font-extrabold text-lg text-[#111827] leading-snug mt-0.5">
                        Bàn giao tận xưởng &amp; Ứng dụng SmartBMS App tiếng Việt
                      </h3>
                    </div>
                    <span className="w-9 h-9 rounded-[5px] bg-[#CCFBF1] text-[#0F766E] border-2 border-[#111827] flex items-center justify-center shrink-0">
                      <Package className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#111827]">
                          Kiểm tra 100% trước khi xuất kho:
                        </strong>{' '}
                        Thử tải giả mọi bo mạch, giao tận xưởng tại Đà Nẵng kèm dây cắm chống ngược
                        và sơ đồ tiếng Việt ép plastic.
                      </span>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#111827]">Vận chuyển gọn nhẹ đi tỉnh:</strong> Chỉ
                        gửi hộp mạch rời (~185g, không kèm cell pin) nên gửi chuyển phát nhanh thuận
                        tiện, không vướng quy định hàng dễ cháy nổ.
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Card: Hỗ trợ sau bán hàng */}
                <div className="relative bg-[#FAF7F2] border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#E85D3F] p-5 sm:p-6 space-y-4 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#E85D3F]" />
                  <div className="flex items-start justify-between gap-3 pt-1">
                    <div>
                      <div className="font-mono-tech text-[11px] font-extrabold text-[#E85D3F] uppercase tracking-wider">
                        HỖ TRỢ SAU BÁN HÀNG
                      </div>
                      <h3 className="font-display font-extrabold text-lg text-[#111827] leading-snug mt-0.5">
                        Kênh hỗ trợ kỹ thuật nhanh &amp; Cập nhật phần mềm
                      </h3>
                    </div>
                    <span className="w-9 h-9 rounded-[5px] bg-[#FFEDD5] text-[#C2410C] border-2 border-[#111827] flex items-center justify-center shrink-0">
                      <Headphones className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#E85D3F] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#111827]">
                          Zalo kỹ thuật phản hồi dưới 2 giờ làm việc:
                        </strong>{' '}
                        Giải đáp nhanh cho thợ khi đấu dây, cài đặt và nhắc xưởng đặt hàng theo nhịp
                        lắp đặt.
                      </span>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-[6px] p-3.5 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#E85D3F] shrink-0 mt-1" />
                      <span>
                        <strong className="text-[#111827]">Cập nhật phần mềm định kỳ:</strong> Thông
                        báo bản nâng cấp ứng dụng tiếng Việt và cải thiện hiển thị cảnh báo pin.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Signature Dark Callout Strip */}
              <div className="bg-[#111827] text-white border-2 border-[#111827] rounded-[7px] shadow-[4px_4px_0px_#F5B82E] px-5 py-4 flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-[5px] bg-[#0D9488] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                  <strong className="text-[#F5B82E]">Bảo hành trực tiếp tại Đà Nẵng:</strong> Đổi
                  mới 1-đổi-1 trong 7 ngày đầu · Sửa chữa miễn phí đến hết tháng thứ 3 · Sau 3 tháng
                  duy trì xem nhật ký lỗi miễn phí &amp; sửa thay linh kiện giá ưu đãi.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
